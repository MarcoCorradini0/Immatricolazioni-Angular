import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Immatricolazione } from '../../models/immatricolazione';
import { ImmatricolazioneService } from '../../services/immatricolazione';

@Component({
  selector: 'app-immatricolazioni',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './immatricolazioni.html',
  styleUrl: './immatricolazioni.css',
})
export class Immatricolazioni implements OnInit {

  list: Immatricolazione[] = [];
  searchTarga = '';
  searchProprietario = '';
  form: Immatricolazione = this.empty();

  constructor(private service: ImmatricolazioneService) { }

  ngOnInit(): void {
    this.loadAll();
  }

  // ================= LOAD =================
  loadAll() {
    this.service.getAll().subscribe({
      next: res => {
        this.list = res;
        console.log('LOAD ok', res);
      },
      error: err => {
        this.list = [];
        console.log('LOAD ERROR', err);
      }
    });
  }

  // ================= SEARCH =================
  search() {
    const t = this.searchTarga.trim();
    const p = this.searchProprietario.trim();

    if (!t && !p) {
      this.loadAll();
      return;
    }
    const params: any = {};

    if (t) params.targa = t;
    if (p) params.owner = p;

    this.service.searchByFilters(params).subscribe({
      next: res => this.list = res,
      error: err => {
        console.error(err);
        this.list = [];
      }
    });
  }

  // ================= RESET =================
  reset() {
    this.searchTarga = '';
    this.searchProprietario = '';
    this.loadAll();
  }

  // ================= SAVE =================
  save() {
    this.service.create(this.form).subscribe({
      next: () => {
        this.loadAll();
        this.form = this.empty();
      },
      error: err => console.error(err)
    });
  }

  // ================= DELETE =================
  delete(id?: number) {
    if (!id) return;

    this.service.delete(id).subscribe({
      next: () => this.loadAll()
    });
  }

  // ================= EMPTY FORM =================
  private empty(): Immatricolazione {
    return {
      targa: '',
      numeroTelaio: '',
      dataImmatricolazione: '',
      comuneImmatricolazione: '',
      codiceFiscaleProprietario: '',
      partitaIvaProprietario: '',
      classeVeicolo: 'M',
      scadenzaRevisione: '',
      radiato: false
    };
  }
}