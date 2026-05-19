import { Component } from '@angular/core';
import { ServicemedService } from '../services/servicemed.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-addservices',
  templateUrl: './addservices.component.html',
  styleUrls: ['./addservices.component.css']
})
export class AddservicesComponent {
services:any
        constructor(private service:ServicemedService){
        }
        ngOnInit():void{
              this.getAllservice()
      }
        getAllservice() {
         this.service.getAllservices().subscribe(
          (res:any)=>{
            this.services=res
            console.log(this.services)
          }
        )
        }
      
  // ── Supprimer un service ──────────────────────────────────
  deleteService(id: any) {
  Swal.fire({
    title: 'Confirmation',
    text: 'Voulez-vous vraiment supprimer ce service ?',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonText: 'Oui, supprimer',
    cancelButtonText: 'Annuler'
  }).then((result) => {
    if (result.isConfirmed) {
      this.service.deleteService(id).subscribe({
        next: () => {
          // ✅ Supprimer localement SEULEMENT si la BDD a répondu OK
          this.services = this.services.filter((s: any) => s.id !== id);
          Swal.fire({ icon: 'success', title: 'Service supprimé avec succès !' });
        },
        error: (err) => {
          console.error('Erreur suppression:', err);
          Swal.fire({ icon: 'error', title: 'Erreur', text: 'Impossible de supprimer ce service.' });
        }
      });
    }
  });
}
}
