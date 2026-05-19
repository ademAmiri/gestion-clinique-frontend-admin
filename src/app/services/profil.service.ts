import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ProfilService {
 constructor(private http:HttpClient) { }



  getAll(){
    return(this.http.get('http://localhost:8082/getAllAdmin'))
  }
   // ── GET ONE ──────────────────────────────────────────────
  getOneAdmin(id: any) {
    return this.http.get(`http://localhost:8082/getAdmin/${id}`);
  }
 
  // ── CREATE ───────────────────────────────────────────────
  saveAdmin(formData: FormData) {
    return this.http.post(`http://localhost:8082/saveAdmin`, formData);
  }
 
  // ── UPDATE ───────────────────────────────────────────────
  updateAdmin(id: any, admin: any) {
   return this.http.put(`http://localhost:8082/UpdateAdmin/${id}`, admin);
  }
   // ── UPDATE PASSWORD ───────────────────────────────────────────────
  updatePassword(id: any, admin: any) {
   return this.http.put(`http://localhost:8082/UpdatepasswordAdmin/${id}`, admin);
  }
 
  // ── DELETE ───────────────────────────────────────────────
  deleteAdmin(id: any) {
    return this.http.delete(`http://localhost:8082/deleteAdmin/${id}`);
  }
}
