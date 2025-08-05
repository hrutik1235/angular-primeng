import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class PerplexityService {
  private apiUrl = 'https://api.perplexity.ai/chat/completions';
  private apiKey = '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';

  constructor(private http: HttpClient) {}

  queryPerplexity(
    prompt: string,
    model: string = 'sonar-pro'
  ): Observable<any> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      Authorization: `Bearer ${this.apiKey}`,
    });

    const body = {
      model: model,
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
    };

    return this.http.post(this.apiUrl, body, { headers });
  }
}
