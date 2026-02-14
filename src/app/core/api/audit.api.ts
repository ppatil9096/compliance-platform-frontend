import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { AuditEvent } from './models';

@Injectable({ providedIn: 'root' })
export class AuditApi {
  constructor(private http: HttpClient) {}
  list(page=0,size=50) { return this.http.get<{content: AuditEvent[]}>(`/api/audit/events?page=${page}&size=${size}`); }
}
