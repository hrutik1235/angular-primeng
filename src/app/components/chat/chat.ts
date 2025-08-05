import { Component } from '@angular/core';
import { PerplexityService } from '../../services/perplexity';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Button } from 'primeng/button';

@Component({
  selector: 'app-chat',
  imports: [ReactiveFormsModule, FormsModule, Button],
  templateUrl: './chat.html',
  styleUrl: './chat.css',
})
export class Chat {
  userInput = '';
  response = '';
  isLoading = false;

  constructor(private perplexityService: PerplexityService) {}

  submitQuery() {
    if (!this.userInput.trim()) return;

    this.isLoading = true;
    this.perplexityService.queryPerplexity(this.userInput).subscribe({
      next: (data) => {
        this.response = data.choices[0]?.message?.content || 'No response';
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error:', err);
        this.response = 'Error occurred while fetching response';
        this.isLoading = false;
      },
    });
  }
}
