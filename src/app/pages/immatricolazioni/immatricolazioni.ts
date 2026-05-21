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
  immatricolazioni: Immatricolazione[]=[];

  form: Immatricolazione=this.createEmptyForm();

  constructor(private service: ImmatricolazioneService){}

  ngOnInit(): void{
    this.loadData();
  }

  private createEmptyForm(): Immatricolazione{
    return {
      targa:'',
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

  loadData(){
    this.service.getAll().subscribe({
      next: res=>this.immatricolazioni=res
    });
  }

  save(){
    this.service.create(this.form).subscribe({
      next: ()=>{
        this.loadData();
        this.form=this.createEmptyForm();
      }
    });
  }

  delete(id?: number){
    if(!id) return;
    this.service.delete(id).subscribe({
      next: ()=>this.loadData()
    });
  }
}
