import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatListModule } from '@angular/material/list';
import { MatTableModule } from '@angular/material/table';

@Component({
  selector: 'app-ai-analysis-panel',
  standalone: true,
  imports: [
    CommonModule,
    MatIconModule,
    MatChipsModule,
    MatListModule,
    MatTableModule
  ],
  templateUrl: './ai-analysis-panel.component.html',
  styleUrls: ['./ai-analysis-panel.component.scss']
})
export class AiAnalysisPanelComponent {
  @Input() analysis: any = null;

  displayedColumns: string[] = ['type', 'text', 'interpretation', 'page'];
}
