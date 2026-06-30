import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { AiAssistantService, SessionDTO } from './services/ai-assistant.service';

@Component({
  selector: 'app-ai-assistant',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatIconModule, MatButtonModule, MatSnackBarModule, MatProgressBarModule],
  templateUrl: './ai-assistant.component.html',
  styleUrls: ['./ai-assistant.component.scss'],
})
export class AiAssistantComponent implements OnInit {
  aiService = inject(AiAssistantService);
  snackBar = inject(MatSnackBar);

  sessions = signal<SessionDTO[]>([]);
  loading = signal(false);

  ngOnInit() {
    this.loadSessions();
  }

  loadSessions() {
    this.loading.set(true);
    this.aiService.loadSessions().subscribe({
      next: (data) => {
        this.sessions.set(data);
        this.loading.set(false);
      },
      error: () => {
        this.snackBar.open('Failed to load chat history', 'Close', { duration: 3000 });
        this.loading.set(false);
      }
    });
  }

  openChat(session?: SessionDTO) {
    if (session) {
      this.aiService.loadMessages(session.id).subscribe(() => {
        if (!this.aiService.isOpen()) {
          this.aiService.toggleChat();
        }
      });
    } else {
      // Start new chat logic - backend assigns ID on first message
      this.aiService.messages.set([]); // clear messages
      if (!this.aiService.isOpen()) {
        this.aiService.toggleChat();
      }
    }
  }

  deleteSession(id: number) {
    if (confirm('Are you sure you want to delete this conversation?')) {
      this.aiService.deleteSession(id).subscribe({
        next: () => {
          this.snackBar.open('Conversation deleted', 'Close', { duration: 3000 });
          this.loadSessions();
        },
        error: () => this.snackBar.open('Failed to delete', 'Close', { duration: 3000 })
      });
    }
  }

  closeSession(id: number) {
    this.aiService.closeSession(id).subscribe({
      next: () => {
        this.snackBar.open('Session closed and summarized asynchronously', 'Close', { duration: 3000 });
        // wait a bit for async summary to generate, then reload
        setTimeout(() => this.loadSessions(), 2000);
      }
    });
  }
}
