import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Landservice {
  
  private apiUrl = 'http://localhost:8080/api/leads';

  constructor(private http: HttpClient) {}

  submitLead(data: any) {
    return this.http.post(this.apiUrl, data);
  }
}
