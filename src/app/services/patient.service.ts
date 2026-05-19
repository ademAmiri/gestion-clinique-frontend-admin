import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PatientService {

  constructor(private http:HttpClient) { }



  getAllPatient(){
    return(this.http.get('http://localhost:8082/getAllPatient'))
  }
   // ── GET ONE ──────────────────────────────────────────────
  getOnePatient(id: any) {
    return this.http.get(`http://localhost:8082/getPatient/${id}`);
  }
 
  // ── CREATE ───────────────────────────────────────────────
  savePatient(formData: FormData) {
    return this.http.post(`http://localhost:8082/savePatient`, formData);
  }
 
  // ── UPDATE ───────────────────────────────────────────────
  updatePatient(id: any, patient: any) {
   return this.http.put(`http://localhost:8082/UpdatePatient/${id}`, patient);
  }
 
  // ── DELETE ───────────────────────────────────────────────
  deletePatient(id: any) {
    return this.http.delete(`http://localhost:8082/deletePatient/${id}`);
  }
    checkEmail(username: string): Observable<boolean> {
    return this.http.get<boolean>(`http://localhost:8082/checkEmail?username=${username}`);
  }
  
  checkMotDePasse(motDePasse: string): Observable<boolean> {
    return this.http.get<boolean>(`http://localhost:8082/checkMotDePasse?motDePasse=${motDePasse}`);
  }
  checkEmailExists(username: string, excludeId: number): Observable<any> {
  return this.http.get<{ exists: boolean }>(
    `http://localhost:8082/check-email?username=${username}&excludeId=${excludeId}`
  );

} 
checkMotDePasseExists(motDePasse: string, excludeId: number): Observable<any> {
  return this.http.get(`http://localhost:8082/check-motDePasse?motDePasse=${motDePasse}&excludeId=${excludeId}`);
} 
}
