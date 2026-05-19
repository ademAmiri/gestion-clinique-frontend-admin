import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ServicemedService {

  constructor(private http: HttpClient) { }


  getAllservices(){
    return(this.http.get('http://localhost:8082/auth/getAllService'))
  }
  saveService(formData: FormData)
  {
    return (this.http.post('http://localhost:8082/auth/saveService', formData))
  }

   // ── GET ONE ──────────────────────────────────────────────
  getOneService(id: any) {
    return this.http.get(`http://localhost:8082/auth/getOneService/${id}`);
  }
 
 
  // ── UPDATE ───────────────────────────────────────────────
  updateService(id: any, service: any) {
   return this.http.put(`http://localhost:8082/auth/UpdateService/${id}`, service);
  }
 
  // ── DELETE ───────────────────────────────────────────────
  deleteService(id: any) {
    return this.http.delete(`http://localhost:8082/auth/deleteService/${id}`);
  }
  
}
