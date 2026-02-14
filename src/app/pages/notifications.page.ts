import { Component, OnInit } from '@angular/core';
import { NotificationsApi } from '../core/api/notifications.api';
import { Notification } from '../core/api/models';

@Component({
  standalone: true,
  template: `
  <h2 class="text-lg font-semibold">Notifications</h2>
  <div class="mt-4 bg-white border rounded-xl">
    <div class="p-4 border-b font-medium">My latest notifications</div>
    <div class="p-4 text-sm text-slate-600" *ngIf="items.length===0">No notifications yet.</div>
    <ul>
      <li *ngFor="let n of items" class="px-4 py-3 border-b last:border-b-0">
        <div class="text-sm">{{ n.message }}</div>
        <div class="text-xs text-slate-500">{{ n.createdAt }}</div>
      </li>
    </ul>
  </div>
  `
})
export class NotificationsPage implements OnInit {
  items: Notification[] = [];
  constructor(private api: NotificationsApi) {}
  ngOnInit(): void { this.api.mine().subscribe(r => this.items = r); }
}
