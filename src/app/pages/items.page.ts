import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { TrackerApi } from '../core/api/tracker.api';
import { CatalogApi } from '../core/api/catalog.api';
import { ComplianceItem, ComplianceType } from '../core/api/models';

@Component({
  standalone: true,
  imports: [FormsModule, RouterLink],
  template: `
  <div class="flex items-center justify-between">
    <h2 class="text-lg font-semibold">Compliance Items</h2>
  </div>

  <div class="grid grid-cols-1 lg:grid-cols-3 gap-4 mt-4">
    <div class="lg:col-span-2 bg-white border rounded-xl">
      <div class="p-4 border-b font-medium">Items</div>
      <div class="p-4 text-sm text-slate-600" *ngIf="items.length===0">No items yet. Create one.</div>
      <ul>
        <li *ngFor="let i of items" class="px-4 py-3 border-b last:border-b-0 flex items-center justify-between">
          <div>
            <div class="font-medium">{{ i.title }}</div>
            <div class="text-xs text-slate-500">Due {{ i.dueDate }} • {{ i.status }} • Owner {{ i.owner || '-' }}</div>
          </div>
          <a [routerLink]="['/items', i.id]" class="text-sm px-3 py-1.5 rounded bg-white border hover:bg-slate-50">Open</a>
        </li>
      </ul>
    </div>

    <div class="bg-white border rounded-xl">
      <div class="p-4 border-b font-medium">Create Item</div>
      <div class="p-4 space-y-3">
        <div>
          <label class="text-sm font-medium">Template</label>
          <select class="mt-1 w-full px-3 py-2 border rounded-lg" [(ngModel)]="form.complianceTypeId">
            <option value="" disabled>Select template</option>
            <option *ngFor="let t of types" [value]="t.id">{{ t.name }} ({{ t.frequency }})</option>
          </select>
        </div>
        <div>
          <label class="text-sm font-medium">Title</label>
          <input class="mt-1 w-full px-3 py-2 border rounded-lg" [(ngModel)]="form.title" placeholder="e.g., PF/ESI filing for Jan" />
        </div>
        <div>
          <label class="text-sm font-medium">Due date</label>
          <input type="date" class="mt-1 w-full px-3 py-2 border rounded-lg" [(ngModel)]="form.dueDate" />
        </div>
        <div class="grid grid-cols-2 gap-2">
          <div>
            <label class="text-sm font-medium">Owner</label>
            <input class="mt-1 w-full px-3 py-2 border rounded-lg" [(ngModel)]="form.owner" placeholder="owner" />
          </div>
          <div>
            <label class="text-sm font-medium">Reviewer</label>
            <input class="mt-1 w-full px-3 py-2 border rounded-lg" [(ngModel)]="form.reviewer" placeholder="reviewer" />
          </div>
        </div>
        <div>
          <label class="text-sm font-medium">Notes</label>
          <textarea class="mt-1 w-full px-3 py-2 border rounded-lg" rows="3" [(ngModel)]="form.notes"></textarea>
        </div>

        <button (click)="create()" class="w-full px-3 py-2 rounded-lg bg-slate-900 text-white hover:bg-slate-800">Create</button>
        <p class="text-xs text-slate-500">Create requires ADMIN or OWNER.</p>
      </div>
    </div>
  </div>
  `
})
export class ItemsPage implements OnInit {
  items: ComplianceItem[] = [];
  types: ComplianceType[] = [];

  form: any = { complianceTypeId: '', title: '', notes: '', dueDate: '', owner: 'owner', reviewer: 'reviewer' };

  constructor(private tracker: TrackerApi, private catalog: CatalogApi) {}

  ngOnInit(): void {
    this.refresh();
    this.catalog.list().subscribe(t => {
      this.types = t.filter(x => x.enabled);
      if (this.types.length && !this.form.complianceTypeId) this.form.complianceTypeId = this.types[0].id;
    });
  }

  refresh(){ this.tracker.list().subscribe(i => this.items = i); }

  create(){
    if (!this.form.complianceTypeId || !this.form.title || !this.form.dueDate) return;
    this.tracker.create({ ...this.form }).subscribe(() => {
      this.form.title = '';
      this.form.notes = '';
      this.refresh();
    });
  }
}
