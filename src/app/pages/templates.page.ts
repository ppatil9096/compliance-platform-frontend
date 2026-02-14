import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import { FormsModule } from '@angular/forms';
import { CatalogApi } from '../core/api/catalog.api';
import { ComplianceType } from '../core/api/models';

@Component({
  standalone: true,
  imports: [FormsModule, CommonModule],
  template: `
  <div class="flex items-center justify-between">
    <h2 class="text-lg font-semibold">Templates</h2>
  </div>

  <div class="grid grid-cols-1 lg:grid-cols-3 gap-4 mt-4">
    <div class="lg:col-span-2 bg-white border rounded-xl">
      <div class="p-4 border-b font-medium">Compliance Types</div>
      <div class="p-4 text-sm text-slate-600" *ngIf="types.length===0">No templates yet. Create one.</div>
      <ul>
        <li *ngFor="let t of types" class="px-4 py-3 border-b last:border-b-0 flex items-start justify-between">
          <div>
            <div class="font-medium">{{ t.name }}</div>
            <div class="text-xs text-slate-500">{{ t.frequency }} • severity {{ t.severity }} • enabled {{ t.enabled }}</div>
          </div>
          <button class="text-sm px-3 py-1.5 rounded bg-slate-900 text-white" (click)="edit(t)">Edit</button>
        </li>
      </ul>
    </div>

    <div class="bg-white border rounded-xl">
      <div class="p-4 border-b font-medium">{{ editing ? 'Edit template' : 'Create template' }}</div>
      <div class="p-4 space-y-3">
        <div>
          <label class="text-sm font-medium">Name</label>
          <input class="mt-1 w-full px-3 py-2 border rounded-lg" [(ngModel)]="form.name" />
        </div>
        <div>
          <label class="text-sm font-medium">Frequency</label>
          <select class="mt-1 w-full px-3 py-2 border rounded-lg" [(ngModel)]="form.frequency">
            <option value="MONTHLY">MONTHLY</option>
            <option value="QUARTERLY">QUARTERLY</option>
            <option value="ANNUAL">ANNUAL</option>
            <option value="ONE_TIME">ONE_TIME</option>
          </select>
        </div>

        <div class="grid grid-cols-3 gap-2">
          <div>
            <label class="text-sm font-medium">Severity</label>
            <input type="number" min="1" max="5" class="mt-1 w-full px-3 py-2 border rounded-lg" [(ngModel)]="form.severity" />
          </div>
          <div>
            <label class="text-sm font-medium">Enabled</label>
            <select class="mt-1 w-full px-3 py-2 border rounded-lg" [(ngModel)]="form.enabled">
              <option [ngValue]="true">true</option>
              <option [ngValue]="false">false</option>
            </select>
          </div>
          <div>
            <label class="text-sm font-medium">R1 days</label>
            <input type="number" min="0" max="365" class="mt-1 w-full px-3 py-2 border rounded-lg" [(ngModel)]="form.remindDays1" />
          </div>
        </div>

        <div class="grid grid-cols-2 gap-2">
          <div>
            <label class="text-sm font-medium">R2 days</label>
            <input type="number" min="0" max="365" class="mt-1 w-full px-3 py-2 border rounded-lg" [(ngModel)]="form.remindDays2" />
          </div>
          <div>
            <label class="text-sm font-medium">R3 days</label>
            <input type="number" min="0" max="365" class="mt-1 w-full px-3 py-2 border rounded-lg" [(ngModel)]="form.remindDays3" />
          </div>
        </div>

        <div class="flex gap-2">
          <button (click)="save()" class="flex-1 px-3 py-2 rounded-lg bg-slate-900 text-white hover:bg-slate-800">
            {{ editing ? 'Update' : 'Create' }}
          </button>
          <button (click)="reset()" class="px-3 py-2 rounded-lg bg-white border hover:bg-slate-50">Reset</button>
        </div>
        <p class="text-xs text-slate-500">Create/Update requires ADMIN login.</p>
      </div>
    </div>
  </div>
  `
})
export class TemplatesPage implements OnInit {
  types: ComplianceType[] = [];
  editing: ComplianceType | null = null;

  form: any = { name: '', frequency: 'MONTHLY', enabled: true, severity: 3, remindDays1: 30, remindDays2: 7, remindDays3: 1 };

  constructor(private api: CatalogApi) {}

  ngOnInit(): void { this.refresh(); }

  refresh() { this.api.list().subscribe(t => this.types = t); }

  edit(t: ComplianceType) { this.editing = t; this.form = { ...t }; }

  reset() { this.editing = null; this.form = { name: '', frequency: 'MONTHLY', enabled: true, severity: 3, remindDays1: 30, remindDays2: 7, remindDays3: 1 }; }

  save() {
    if (!this.form.name) return;
    const payload = {
      name: this.form.name,
      frequency: this.form.frequency,
      enabled: !!this.form.enabled,
      severity: Number(this.form.severity),
      remindDays1: Number(this.form.remindDays1),
      remindDays2: Number(this.form.remindDays2),
      remindDays3: Number(this.form.remindDays3)
    };

    const obs = !this.editing ? this.api.create(payload) : this.api.update(this.editing.id, payload);
    obs.subscribe(() => { this.reset(); this.refresh(); });
  }
}
