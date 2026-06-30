import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError, map } from 'rxjs/operators';
import { Observable, of } from 'rxjs';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  isTyping?: boolean;
}

export interface SessionDTO {
  id: number;
  title: string;
  createdAt: string;
  lastActivityAt: string;
  messageCount: number;
  summary?: string;
  status?: string;
}

export interface ChatResponseDTO {
  id: number;
  role: string;
  content: string;
  timestamp: string;
}

const FALLBACK_WELCOME = 'Hello! How can I help you today?';

@Injectable({
  providedIn: 'root'
})
export class AiAssistantService {
  private apiUrl = 'http://localhost:8080/api/ai';
  private currentSessionId: number | null = null;

  messages = signal<ChatMessage[]>([]);
  isOpen = signal(false);
  unreadCount = signal(0);
  welcomeLoading = signal(true);

  constructor(private http: HttpClient) {
    this.http.get<{ message: string }>(`${this.apiUrl}/config/welcome`).pipe(
      map(res => res?.message?.trim() || FALLBACK_WELCOME),
      catchError(() => of(FALLBACK_WELCOME))
    ).subscribe(welcomeText => {
      this.messages.set([{
        id: 'welcome',
        role: 'assistant',
        content: welcomeText,
        timestamp: new Date()
      }]);
      this.welcomeLoading.set(false);
    });
  }

  toggleChat() {
    this.isOpen.update(v => !v);
    if (this.isOpen()) {
      this.unreadCount.set(0);
    }
  }

  loadSessions(): Observable<SessionDTO[]> {
    return this.http.get<SessionDTO[]>(`${this.apiUrl}/sessions`);
  }

  loadMessages(sessionId: number): Observable<ChatResponseDTO[]> {
    return this.http.get<ChatResponseDTO[]>(`${this.apiUrl}/sessions/${sessionId}/messages`).pipe(
      map(msgs => {
        this.currentSessionId = sessionId;
        this.messages.set(msgs.map(m => ({
          id: m.id.toString(),
          role: m.role as 'user' | 'assistant',
          content: m.content,
          timestamp: new Date(m.timestamp)
        })));
        return msgs;
      })
    );
  }

  deleteSession(sessionId: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/sessions/${sessionId}`);
  }

  closeSession(sessionId: number): Observable<void> {
    return this.http.post<void>(`${this.apiUrl}/sessions/${sessionId}/close`, {});
  }

  async sendMessage(content: string) {
    const userMsgId = Date.now().toString();
    const userMsg: ChatMessage = {
      id: userMsgId,
      role: 'user',
      content,
      timestamp: new Date()
    };
    
    this.messages.update(msgs => [...msgs, userMsg]);
    
    const typingId = 'typing-' + Date.now();
    this.messages.update(msgs => [...msgs, {
      id: typingId,
      role: 'assistant',
      content: '',
      timestamp: new Date(),
      isTyping: true
    }]);

    this.http.post<ChatResponseDTO>(`${this.apiUrl}/chat`, {
      sessionId: this.currentSessionId,
      message: content
    }).subscribe({
      next: (response) => {
        // If we don't have a session ID yet, we might want to fetch it or rely on the backend to provide it.
        // For simplicity, we just display the message.
        this.messages.update(msgs => {
          const filtered = msgs.filter(m => m.id !== typingId);
          return [...filtered, {
            id: response.id ? response.id.toString() : Date.now().toString(),
            role: 'assistant',
            content: response.content,
            timestamp: new Date(response.timestamp || new Date())
          }];
        });
        
        if (!this.isOpen()) {
          this.unreadCount.update(c => c + 1);
        }
      },
      error: (err) => {
        this.messages.update(msgs => {
          const filtered = msgs.filter(m => m.id !== typingId);
          return [...filtered, {
            id: Date.now().toString(),
            role: 'assistant',
            content: "Sorry, I'm having trouble connecting to the server.",
            timestamp: new Date()
          }];
        });
      }
    });
  }

  // Example of using EventSource for streaming
  sendMessageStream(content: string) {
    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content,
      timestamp: new Date()
    };
    
    this.messages.update(msgs => [...msgs, userMsg]);
    
    const assistantId = 'stream-' + Date.now();
    this.messages.update(msgs => [...msgs, {
      id: assistantId,
      role: 'assistant',
      content: '',
      timestamp: new Date()
    }]);

    // Note: Angular HttpClient doesn't support EventSource directly for POST easily.
    // fetch API or an EventSource polyfill could be used.
    fetch(`${this.apiUrl}/chat/stream`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        sessionId: this.currentSessionId,
        message: content
      })
    }).then(async response => {
      if (response.status === 429) {
          this.messages.update(msgs => msgs.map(m => 
              m.id === assistantId ? {...m, content: 'Rate limit exceeded. Please wait a minute before trying again.'} : m
          ));
          return;
      }
      const reader = response.body?.getReader();
      const decoder = new TextDecoder();
      if (reader) {
        let done = false;
        while (!done) {
          const { value, done: isDone } = await reader.read();
          done = isDone;
          if (value) {
            const chunk = decoder.decode(value);
            // parse SSE: "data: chunk\n\n"
            const lines = chunk.split('\n');
            for (const line of lines) {
              if (line.startsWith('data:')) {
                const data = line.replace('data:', '');
                if (data.trim() !== '') {
                  this.messages.update(msgs => msgs.map(m => {
                    if (m.id === assistantId) {
                      return { ...m, content: m.content + data };
                    }
                    return m;
                  }));
                }
              }
            }
          }
        }
      }
    }).catch(err => {
      this.messages.update(msgs => msgs.map(m => 
          m.id === assistantId ? {...m, content: 'Error connecting to the stream.'} : m
      ));
    });
  }
}
