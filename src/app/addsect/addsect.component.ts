import { Component } from '@angular/core';
import { SecretaireService } from '../services/secretaire.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-addsect',
  templateUrl: './addsect.component.html',
  styleUrls: ['./addsect.component.css']
})
export class AddsectComponent {
       secretaires:any
        constructor(private secretaire:SecretaireService){
        }
        ngOnInit():void{
              this.getAllSecretaires()
      }
        getAllSecretaires() {
         this.secretaire.getAllSecretaire().subscribe(
          (res:any)=>{
            this.secretaires=res
            console.log(this.secretaires)
          }
        )
        }
      
          // ── Supprimer un secretaire ──────────────────────────────────
        deleteSecretaire(id: any) {
  Swal.fire({
    title: 'Confirmation',
    text: 'Voulez-vous vraiment supprimer cette secrétaire ?',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonText: 'Oui, supprimer',
    cancelButtonText: 'Annuler'
  }).then((result) => {
    if (result.isConfirmed) {
      this.secretaire.deleteSecretaire(id).subscribe({
        next: () => {
          // ✅ Supprimer localement SEULEMENT si la BDD a répondu OK
          this.secretaires = this.secretaires.filter((s: any) => s.id !== id);
          Swal.fire({ icon: 'success', title: 'Secrétaire supprimée avec succès !' });
        },
        error: (err) => {
          console.error('Erreur suppression:', err);
          Swal.fire({ icon: 'error', title: 'Erreur', text: 'Impossible de supprimer cette secrétaire.' });
        }
      });
    }
  });
}

}
