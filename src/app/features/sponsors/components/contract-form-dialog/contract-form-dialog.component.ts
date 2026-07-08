import { Component, OnInit, Inject, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatIconModule } from '@angular/material/icon';
import { SponsorService } from '../../services/sponsor.service';
import { debounceTime, distinctUntilChanged, map, startWith } from 'rxjs/operators';
import { Observable } from 'rxjs';

export interface ContractFormDialogData {
  sponsorId: number;
  contract?: any; // If editing
}

@Component({
  selector: 'app-contract-form-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatAutocompleteModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatIconModule
  ],
  templateUrl: './contract-form-dialog.component.html',
  styleUrls: ['./contract-form-dialog.component.scss']
})
export class ContractFormDialogComponent implements OnInit {
  private fb = inject(FormBuilder);
  private sponsorService = inject(SponsorService);
  private dialogRef = inject(MatDialogRef<ContractFormDialogComponent>);
  
  data = inject<ContractFormDialogData>(MAT_DIALOG_DATA);

  form!: FormGroup;
  isEditMode = false;
  loading = signal(false);

  athletes: any[] = [];
  events: any[] = [];
  pfes: any[] = [];
  
  filteredSubjects = signal<any[]>([]);

  ngOnInit() {
    this.isEditMode = !!this.data.contract;
    this.initForm();
    this.loadAutocompleteData();
    
    // Listen to contractType changes
    this.form.get('contractType')?.valueChanges.subscribe(() => {
      this.updateSubjectValidators();
    });

    // Listen to subject auto-complete filter input
    this.form.get('subjectSearch')?.valueChanges.pipe(
      debounceTime(150),
      distinctUntilChanged()
    ).subscribe(value => {
      this.filterSubjects(value);
    });
  }

  initForm() {
    const c = this.data.contract;
    this.form = this.fb.group({
      contractType: [c?.contractType || 'GENERAL', Validators.required],
      subjectId: [c?.subjectId || null],
      subjectName: [c?.subjectName || ''],
      subjectSearch: [''], // dummy field for autocomplete input
      startDate: [c?.startDate ? new Date(c.startDate) : null, Validators.required],
      endDate: [c?.endDate ? new Date(c.endDate) : null, Validators.required],
      value: [c?.value || null, [Validators.required, Validators.min(0)]],
      description: [c?.description || ''],
      status: [c?.status || 'DRAFT', Validators.required]
    });

    if (this.isEditMode) {
      this.form.get('subjectSearch')?.setValue(c.subjectName || '');
    }

    this.updateSubjectValidators();
  }

  loadAutocompleteData() {
    // 1. Fetch athletes
    this.sponsorService.getAthletes().subscribe({
      next: (data) => {
        this.athletes = data;
        if (this.form.get('contractType')?.value === 'ATHLETE') {
          this.filterSubjects('');
        }
      }
    });

    // 2. Fetch events
    this.sponsorService.getEvents().subscribe({
      next: (data) => {
        this.events = data;
        if (this.form.get('contractType')?.value === 'COMPETITION') {
          this.filterSubjects('');
        }
      }
    });

    // 3. Fetch PFEs
    this.sponsorService.getPFEs(this.data.sponsorId).subscribe({
      next: (data) => {
        this.pfes = data;
        if (this.form.get('contractType')?.value === 'PFE') {
          this.filterSubjects('');
        }
      }
    });
  }

  updateSubjectValidators() {
    const type = this.form.get('contractType')?.value;
    const subjectIdCtrl = this.form.get('subjectId');
    const subjectNameCtrl = this.form.get('subjectName');
    const searchCtrl = this.form.get('subjectSearch');

    if (type === 'GENERAL') {
      subjectIdCtrl?.clearValidators();
      subjectNameCtrl?.clearValidators();
      searchCtrl?.clearValidators();
      
      subjectIdCtrl?.setValue(null);
      subjectNameCtrl?.setValue('');
      searchCtrl?.setValue('');
    } else {
      subjectIdCtrl?.setValidators([Validators.required]);
      subjectNameCtrl?.setValidators([Validators.required]);
    }
    
    subjectIdCtrl?.updateValueAndValidity();
    subjectNameCtrl?.updateValueAndValidity();

    // Re-filter list on type changes
    this.filterSubjects('');
  }

  filterSubjects(query: any) {
    const type = this.form.get('contractType')?.value;
    const filterValue = typeof query === 'string' ? query.toLowerCase() : '';

    let list: any[] = [];
    if (type === 'ATHLETE') {
      list = this.athletes.map(a => ({ id: a.id, name: a.fullName }));
    } else if (type === 'COMPETITION') {
      list = this.events.map(e => ({ id: e.id, name: e.name }));
    } else if (type === 'PFE') {
      list = this.pfes.map(p => ({ id: p.id, name: `${p.studentName} - ${p.pfeTitle}` }));
    }

    if (filterValue) {
      this.filteredSubjects.set(list.filter(item => item.name.toLowerCase().includes(filterValue)));
    } else {
      this.filteredSubjects.set(list);
    }
  }

  onSubjectSelected(event: any) {
    const selected = event.option.value;
    this.form.get('subjectId')?.setValue(selected.id);
    this.form.get('subjectName')?.setValue(selected.name);
    this.form.get('subjectSearch')?.setValue(selected.name);
  }

  formatDate(date: Date | null): string | null {
    if (!date) return null;
    const offset = date.getTimezoneOffset();
    const localDate = new Date(date.getTime() - (offset * 60 * 1000));
    return localDate.toISOString().split('T')[0];
  }

  onSubmit() {
    if (this.form.invalid) return;

    this.loading.set(true);
    const formVal = this.form.value;

    const payload = {
      sponsorId: this.data.sponsorId,
      contractType: formVal.contractType,
      subjectId: formVal.subjectId,
      subjectName: formVal.subjectName,
      startDate: this.formatDate(formVal.startDate),
      endDate: this.formatDate(formVal.endDate),
      value: formVal.value,
      description: formVal.description,
      status: formVal.status
    };

    if (this.isEditMode) {
      this.sponsorService.updateContract(this.data.contract.id, payload).subscribe({
        next: (result) => {
          this.loading.set(false);
          this.dialogRef.close(result);
        },
        error: () => {
          this.loading.set(false);
        }
      });
    } else {
      this.sponsorService.createContract(payload).subscribe({
        next: (result) => {
          this.loading.set(false);
          this.dialogRef.close(result);
        },
        error: () => {
          this.loading.set(false);
        }
      });
    }
  }
}
