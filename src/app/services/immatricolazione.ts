import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Immatricolazione } from '../models/immatricolazione';

@Injectable({
  providedIn: 'root',
})
export class ImmatricolazioneService {
  private api='http://localhost:8080/immatricolazioni';
  constructor(private http: HttpClient){}
  
  getAll(): Observable<Immatricolazione[]>{
    return this.http.get<Immatricolazione[]>(this.api);
  }
  create(data: Immatricolazione): Observable<Immatricolazione>{
    return this.http.post<Immatricolazione>(this.api, data);
  }
  update(id: number, data: Immatricolazione): Observable<Immatricolazione>{
    return this.http.put<Immatricolazione>(`${this.api}/${id}`, data);
  }
  delete(id: number): Observable<void>{
    return this.http.delete<void>(`${this.api}/${id}`);
  }
  searchByTarga(targa: string): Observable<Immatricolazione[]>{
    return this.http.get<Immatricolazione[]>(`${this.api}/search?targa=${targa}`);
  }
  rinnovaRevisione(id: number, data: string){
    return this.http.patch(`${this.api}/${id}/revisione`, {scadenzaRevisione: data});
  }
}
