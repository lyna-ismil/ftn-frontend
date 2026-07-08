import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { SponsorService } from '../../services/sponsor.service';
import { ContractFormDialogComponent } from '../contract-form-dialog/contract-form-dialog.component';
import { ContractDetailDialogComponent } from '../contract-detail-dialog/contract-detail-dialog.component';
import { ContractImportDialogComponent } from '../contract-import-dialog/contract-import-dialog.component';
import { PfeSectionComponent } from '../pfe-section/pfe-section.component';
import { MatTabsModule } from '@angular/material/tabs';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-contracts-tab',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatButtonModule,
    MatCardModule,
    MatIconModule,
    MatSelectModule,
    MatFormFieldModule,
    MatDialogModule,
    MatSnackBarModule,
    MatTabsModule,
    MatProgressSpinnerModule,
    PfeSectionComponent
  ],
  templateUrl: './contracts-tab.component.html',
  styleUrls: ['./contracts-tab.component.scss']
})
export class ContractsTabComponent implements OnInit, OnChanges {
  private sponsorService = inject(SponsorService);
  private dialog = inject(MatDialog);
  private snackBar = inject(MatSnackBar);

  @Input() sponsorId: number | null = null;
  @Input() sponsors: any[] = [];
  @Output() sponsorIdChange = new EventEmitter<number | null>();

  selectedSponsorId: number | null = null;

  contracts = signal<any[]>([]);
  filterStatus = '';
  filterType = '';
  loading = signal(false);

  ngOnInit() {
    this.selectedSponsorId = this.sponsorId;
    this.loadContracts();
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['sponsorId']) {
      this.selectedSponsorId = this.sponsorId;
      this.loadContracts();
    }
  }

  onSponsorSelectionChange(sponsorId: number | null) {
    this.selectedSponsorId = sponsorId;
    this.sponsorId = sponsorId;
    this.sponsorIdChange.emit(sponsorId);
    this.loadContracts();
  }

  openImportDialog(): void {
    const dialogRef = this.dialog.open(ContractImportDialogComponent, {
      width: '600px',
      disableClose: true
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result?.success) {
        this.loadContracts();
        if (result.contractId) {
          // fetch and open details
          this.sponsorService.getContract(result.contractId).subscribe({
            next: (contract) => this.viewDetails(contract),
            error: () => {}
          });
        }
      }
    });
  }

  loadContracts() {
    if (!this.sponsorId) {
      this.contracts.set([]);
      return;
    }
    this.loading.set(true);
    this.sponsorService.getContracts(this.sponsorId, this.filterStatus, this.filterType).subscribe({
      next: (data) => {
        this.contracts.set(data);
        this.loading.set(false);
      },
      error: (err) => {
        this.snackBar.open('Failed to load contracts', 'Close', { duration: 3000 });
        this.loading.set(false);
      }
    });
  }

  applyFilters() {
    this.loadContracts();
  }

  openCreateDialog() {
    if (!this.sponsorId) {
      this.snackBar.open('Please select a sponsor first', 'Close', { duration: 3000 });
      return;
    }
    const dialogRef = this.dialog.open(ContractFormDialogComponent, {
      width: '600px',
      data: { sponsorId: this.sponsorId }
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.loadContracts();
      }
    });
  }

  viewDetails(contract: any) {
    const dialogRef = this.dialog.open(ContractDetailDialogComponent, {
      width: '90%',
      maxWidth: '1200px',
      height: '90%',
      data: { contract }
    });

    dialogRef.afterClosed().subscribe((result) => {
      this.loadContracts();
    });
  }

  editContract(contract: any) {
    const dialogRef = this.dialog.open(ContractFormDialogComponent, {
      width: '600px',
      data: { sponsorId: this.sponsorId, contract }
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.loadContracts();
      }
    });
  }

  deleteContract(contract: any) {
    if (confirm(`Are you sure you want to delete contract ${contract.contractNumber}?`)) {
      this.sponsorService.deleteContract(contract.id).subscribe({
        next: () => {
          this.snackBar.open('Contract deleted successfully', 'Close', { duration: 3000 });
          this.loadContracts();
        },
        error: (err) => {
          this.snackBar.open('Failed to delete contract', 'Close', { duration: 3000 });
        }
      });
    }
  }
}
