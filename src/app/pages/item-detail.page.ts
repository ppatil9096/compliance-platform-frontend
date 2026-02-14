import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { TrackerApi } from '../core/api/tracker.api';
import { DocumentsApi } from '../core/api/documents.api';
import { ComplianceItem, DocumentMeta, ComplianceStatus } from '../core/api/models';

@Component({
  standalone: true,
  imports: [RouterLink, FormsModule],
  template: `
  <div>
    <a routerLink="/items" class="text-sm text-slate-600 underline">← Back</a>
    <h2 class="text-lg font-semibold mt-1">{{ item()?.title }}</h2>
    <p class="text-sm text-slate-500">Due {{ item()?.dueDate }} • Status {{ item()?.status }}</p>
  </div>

  <div class="grid grid-cols-1 lg:grid-cols-3 gap-4 mt-4" *ngIf="item() as it">
    <div class="lg:col-span-2 bg-white border rounded-xl">
      <div class="p-4 border-b font-medium">Update</div>
      <div class="p-4 space-y-3">
        <div class="grid grid-cols-2 gap-2">
          <div>
            <label class="text-sm font-medium">Status</label>
            <select class="mt-1 w-full px-3 py-2 border rounded-lg" [(ngModel)]="edit.status">
              <option value="ASSIGNED">ASSIGNED</option>
              <option value="IN_PROGRESS">IN_PROGRESS</option>
              <option value="SUBMITTED">SUBMITTED</option>
              <option value="VERIFIED">VERIFIED</option>
              <option value="CLOSED">CLOSED</option>
            </select>
          </div>
          <div>
            <label class="text-sm font-medium">Due date</label>
            <input type="date" class="mt-1 w-full px-3 py-2 border rounded-lg" [(ngModel)]="edit.dueDate" />
          </div>
        </div>

        <div class="grid grid-cols-2 gap-2">
          <div>
            <label class="text-sm font-medium">Owner</label>
            <input class="mt-1 w-full px-3 py-2 border rounded-lg" [(ngModel)]="edit.owner" />
          </div>
          <div>
            <label class="text-sm font-medium">Reviewer</label>
            <input class="mt-1 w-full px-3 py-2 border rounded-lg" [(ngModel)]="edit.reviewer" />
          </div>
        </div>

        <div>
          <label class="text-sm font-medium">Notes</label>
          <textarea rows="4" class="mt-1 w-full px-3 py-2 border rounded-lg" [(ngModel)]="edit.notes"></textarea>
        </div>

        <button (click)="save()" class="px-3 py-2 rounded-lg bg-slate-900 text-white hover:bg-slate-800">Save</button>
      </div>
    </div>

    <div class="bg-white border rounded-xl">
      <div class="p-4 border-b font-medium">Evidence</div>
      <div class="p-4 space-y-3">
        <input type="file" (change)="onFile($event)" />
        <button [disabled]="!selectedFile" (click)="upload(it.id)" class="w-full px-3 py-2 rounded-lg bg-white border hover:bg-slate-50 disabled:opacity-50">Upload</button>

        <div class="text-sm text-slate-600" *ngIf="docs().length===0">No documents uploaded yet.</div>
        <ul class="space-y-2">
          <li *ngFor="let d of docs()" class="p-3 border rounded-lg flex items-center justify-between">
            <div>
              <div class="text-sm font-medium">{{ d.fileName }}</div>
              <div class="text-xs text-slate-500">{{ d.sizeBytes }} bytes • {{ d.uploadedBy }}</div>
            </div>
            <a class="text-sm underline" [href]="documents.downloadUrl(d.id)" target="_blank">Download</a>
          </li>
        </ul>
      </div>
    </div>
  </div>
  `
})
export class ItemDetailPage implements OnInit {
  item = signal<ComplianceItem | null>(null);
  docs = signal<DocumentMeta[]>([]);
  selectedFile: File | null = null;
  edit: any = { status: 'ASSIGNED', dueDate: '', owner: '', reviewer: '', notes: '' };

  constructor(private route: ActivatedRoute, private tracker: TrackerApi, public documents: DocumentsApi) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id')!;
    this.tracker.get(id).subscribe(it => {
      this.item.set(it);
      this.edit = { status: it.status, dueDate: it.dueDate, owner: it.owner || '', reviewer: it.reviewer || '', notes: it.notes || '' };
      this.refreshDocs(it.id);
    });
  }

  refreshDocs(itemId: string){ this.documents.list(itemId).subscribe(d => this.docs.set(d)); }

  onFile(e: Event){
    const input = e.target as HTMLInputElement;
    this.selectedFile = input.files && input.files.length ? input.files[0] : null;
  }

  upload(itemId: string){
    if (!this.selectedFile) return;
    this.documents.upload(itemId, this.selectedFile).subscribe(() => { this.selectedFile = null; this.refreshDocs(itemId); });
  }

  save(){
    const it = this.item();
    if (!it) return;
    this.tracker.update(it.id, {
      status: this.edit.status as ComplianceStatus,
      dueDate: this.edit.dueDate,
      owner: this.edit.owner,
      reviewer: this.edit.reviewer,
      notes: this.edit.notes
    }).subscribe(updated => this.item.set(updated));
  }
}
