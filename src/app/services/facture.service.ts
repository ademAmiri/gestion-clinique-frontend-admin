import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class FactureService {

  constructor(private http: HttpClient) { }
    getAllfactures(){
      return(this.http.get('http://localhost:8082/getAllFact'))
    }
     // ── GET ONE ──────────────────────────────────────────────
    getOneFacture(id: any) {
      return this.http.get(`http://localhost:8082/getFact/${id}`);
    }
   
    // ── CREATE ───────────────────────────────────────────────
    saveFacture(formData: FormData,id_med: any,id_pat: any) {
      return this.http.post(`http://localhost:8082/saveFact/${id_med}/${id_pat}`, formData);
    }
   
    // ── UPDATE ───────────────────────────────────────────────
    updateFacture(id: any, facture: any) {
      return this.http.put(`http://localhost:8082/UpdateFact/${id}`, facture);
    }
   
    // ── DELETE ───────────────────────────────────────────────
    deleteFacture(id: any) {
      return this.http.delete(`http://localhost:8082/deleteFact/${id}`);
    }
  
    getAllservices(){
      return(this.http.get('http://localhost:8082/auth/getAllService'))
    }
}
