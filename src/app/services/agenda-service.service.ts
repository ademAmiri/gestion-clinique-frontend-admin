import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AgendaServiceService {
  private baseUrl = 'http://localhost:8082';

  constructor(private http: HttpClient) {}

  getAgendaByMedecin(medecinId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/auth/agenda/medecin/${medecinId}`);
  }

  addCreneauAgenda(medecinId: number, agenda: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/auth/agenda/medecin/${medecinId}`, agenda);
  }

  deleteAgenda(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/auth/agenda/${id}`);
  }
   updateCreneauAgenda(id: number, agenda: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/auth/agenda/${id}`, agenda);
  }
}
