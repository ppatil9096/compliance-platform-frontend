import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Notification } from './models';

@Injectable({ providedIn: 'root' })
export class NotificationsApi {
  constructor(private http: HttpClient) {}
  mine() { return this.http.get<Notification[]>('/api/notifications'); }
}
