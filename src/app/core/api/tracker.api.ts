import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ComplianceItem } from './models';

@Injectable({ providedIn: 'root' })
export class TrackerApi {
  constructor(private http: HttpClient) {}

  list() { return this.http.get<ComplianceItem[]>('/api/tracker/items'); }
  get(id: string) { return this.http.get<ComplianceItem>(`/api/tracker/items/${id}`); }
  create(payload: any) { return this.http.post<ComplianceItem>('/api/tracker/items', payload); }
  update(id: string, payload: any) { return this.http.put<ComplianceItem>(`/api/tracker/items/${id}`, payload); }
}
