import { Component, OnInit } from '@angular/core';
import { AuditApi } from '../core/api/audit.api';
import { AuditEvent } from '../core/api/models';

@Component({
  standalone: true,
  template: `
  <h2 class="text-lg font-semibold">Audit</h2>
  <p class="text-sm text-slate-500 mt-1">Visible to ADMIN and AUDITOR roles.</p>

  <div class="mt-4 bg-white border rounded-xl">
    <div class="p-4 border-b font-medium">Latest audit events</div>
    <div class="p-4 text-sm text-slate-600" *ngIf="events.length===0">No audit events yet.</div>
    <ul>
      <li *ngFor="let e of events" class="px-4 py-3 border-b last:border-b-0">
        <div class="text-sm font-medium">{{ e.action }} • {{ e.entityType }} • {{ e.entityId }}</div>
        <div class="text-xs text-slate-500">Actor: {{ e.actor }} • {{ e.createdAt }} • {{ e.details || '' }}</div>
      </li>
    </ul>
  </div>
  `
})
export class AuditPage implements OnInit {
  events: AuditEvent[] = [];
  constructor(private api: AuditApi) {}
  ngOnInit(): void { this.api.list(0,50).subscribe(r => this.events = r.content); }
}
