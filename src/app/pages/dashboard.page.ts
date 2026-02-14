import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TrackerApi } from '../core/api/tracker.api';
import { ComplianceItem } from '../core/api/models';

@Component({
  standalone: true,
  imports: [RouterLink],
  template: `
  <div class="flex items-center justify-between">
    <h2 class="text-lg font-semibold">Dashboard</h2>
    <a routerLink="/items" class="text-sm px-3 py-2 rounded bg-white border hover:bg-slate-50">View all items</a>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
    <div class="bg-white border rounded-xl p-4">
      <div class="text-xs text-slate-500">Due in next 7 days</div>
      <div class="text-2xl font-semibold">{{ dueSoon.length }}</div>
    </div>
    <div class="bg-white border rounded-xl p-4">
      <div class="text-xs text-slate-500">Overdue</div>
      <div class="text-2xl font-semibold">{{ overdue.length }}</div>
    </div>
    <div class="bg-white border rounded-xl p-4">
      <div class="text-xs text-slate-500">Total items</div>
      <div class="text-2xl font-semibold">{{ all.length }}</div>
    </div>
  </div>

  <div class="mt-6 bg-white border rounded-xl">
    <div class="p-4 border-b font-medium">Overdue items</div>
    <div class="p-4 text-sm text-slate-600" *ngIf="overdue.length===0">No overdue items 🎉</div>
    <ul>
      <li *ngFor="let item of overdue" class="px-4 py-3 border-b last:border-b-0 flex items-center justify-between">
        <div>
          <div class="font-medium">{{ item.title }}</div>
          <div class="text-xs text-slate-500">Due {{ item.dueDate }} • Status {{ item.status }}</div>
        </div>
        <a [routerLink]="['/items', item.id]" class="text-sm underline">Open</a>
      </li>
    </ul>
  </div>
  `
})
export class DashboardPage implements OnInit {
  all: ComplianceItem[] = [];
  dueSoon: ComplianceItem[] = [];
  overdue: ComplianceItem[] = [];

  constructor(private tracker: TrackerApi) {}

  ngOnInit(): void {
    this.tracker.list().subscribe(items => {
      this.all = items;
      const today = new Date();
      const plus7 = new Date(); plus7.setDate(today.getDate() + 7);
      this.dueSoon = items.filter(i => {
        const d = new Date(i.dueDate);
        return d >= today && d <= plus7;
      });
      this.overdue = items.filter(i => new Date(i.dueDate) < today && i.status !== 'CLOSED');
    });
  }
}
