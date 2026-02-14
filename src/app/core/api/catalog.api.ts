import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ComplianceType } from './models';

@Injectable({ providedIn: 'root' })
export class CatalogApi {
  constructor(private http: HttpClient) {}

  list() { return this.http.get<ComplianceType[]>('/api/catalog/compliance-types'); }
  create(payload: any) { return this.http.post<ComplianceType>('/api/catalog/compliance-types', payload); }
  update(id: string, payload: any) { return this.http.put<ComplianceType>(`/api/catalog/compliance-types/${id}`, payload); }
  delete(id: string) { return this.http.delete<void>(`/api/catalog/compliance-types/${id}`); }
}
