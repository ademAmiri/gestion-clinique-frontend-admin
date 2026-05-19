import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MedecinService {
  updateMedecinWithImage(id: any, formData: FormData) {
    throw new Error('Method not implemented.');
  }

  constructor(private http: HttpClient) { }
  getAllmedecins(){
    return(this.http.get('http://localhost:8082/getAllMed'))
  }
   // ── GET ONE ──────────────────────────────────────────────
  getOneMedecin(id: any) {
    return this.http.get(`http://localhost:8082/getMed/${id}`);
  }
 
  // ── CREATE ───────────────────────────────────────────────
  saveMedecin(formData: FormData,id_srv: any) {
    return this.http.post(`http://localhost:8082/saveMed/${id_srv}`, formData);
  }
 
  // ── UPDATE ───────────────────────────────────────────────
  updateMedecin(id: any, medecin: any) {
    return this.http.put(`http://localhost:8082/UpdateMedecin/${id}`, medecin);
  }
 
  // ── DELETE ───────────────────────────────────────────────
  deleteMedecin(id: any) {
    return this.http.delete(`http://localhost:8082/deleteMed/${id}`);
  }

  getAllservices(){
    return(this.http.get('http://localhost:8082/auth/getAllService'))
  }

  checkEmail(username: string): Observable<boolean> {
  return this.http.get<boolean>(`http://localhost:8082/checkEmail?username=${username}`);
}

checkMotDePasse(motDePasse: string): Observable<boolean> {
  return this.http.get<boolean>(`http://localhost:8082/checkMotDePasse?motDePasse=${motDePasse}`);
}
 checkEmailExists(username: string, excludeId: number): Observable<any> {
  return this.http.get(`http://localhost:8082/check-email?username=${username}&excludeId=${excludeId}`);
} 





checkMotDePasseExists(motDePasse: string, excludeId: number): Observable<any> {
  return this.http.get(`http://localhost:8082/check-motDePasse?motDePasse=${motDePasse}&excludeId=${excludeId}`);
} 

}
