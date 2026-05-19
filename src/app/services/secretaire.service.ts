import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SecretaireService {

   constructor(private http:HttpClient) { }
  
  
  
    getAllSecretaire(){
      return(this.http.get('http://localhost:8082/getAllSecretaire'))
    }
     // ── GET ONE ──────────────────────────────────────────────
    getOneSecretaire(id: any) {
      return this.http.get(`http://localhost:8082/getOneSecretaire/${id}`);
    }
   
    // ── CREATE ───────────────────────────────────────────────
    saveSecretaire(formData: FormData,id_srv: any) {
      return this.http.post(`http://localhost:8082/saveSecretaire/${id_srv}`, formData);
    }
   
    // ── UPDATE ───────────────────────────────────────────────
    updateSecretaire(id: any, secretaire: any) {
     return this.http.put(`http://localhost:8082/UpdateSecretaire/${id}`, secretaire);
    }
   
    // ── DELETE ───────────────────────────────────────────────
    deleteSecretaire(id: any) {
      return this.http.delete(`http://localhost:8082/deleteSecretaire/${id}`);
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
