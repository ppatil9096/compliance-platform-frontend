import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { DocumentMeta } from './models';

@Injectable({ providedIn: 'root' })
export class DocumentsApi {
  constructor(private http: HttpClient) {}

  list(itemId: string) {
    return this.http.get<DocumentMeta[]>(`/api/documents?complianceItemId=${encodeURIComponent(itemId)}`);
  }

  upload(itemId: string, file: File) {
    const form = new FormData();
    form.append('complianceItemId', itemId);
    form.append('file', file);
    return this.http.post<DocumentMeta>('/api/documents/upload', form);
  }

  downloadUrl(id: string) { return `/api/documents/${id}/download`; }
}
