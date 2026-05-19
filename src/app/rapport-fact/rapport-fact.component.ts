import { Component } from '@angular/core';
import Swal from 'sweetalert2';
import { FactureService } from '../services/facture.service';

@Component({
  selector: 'app-rapport-fact',
  templateUrl: './rapport-fact.component.html',
  styleUrls: ['./rapport-fact.component.css']
})
export class RapportFactComponent {

  factures:any
          constructor(private facture:FactureService){
          }
          ngOnInit():void{
                this.getAllfactures()
        }
          getAllfactures() {
           this.facture.getAllfactures().subscribe(
            (res:any)=>{
              this.factures=res
              console.log(this.factures)
            }
          )
          }
        
     // ── Supprimer un secretaire ──────────────────────────────────
        deleteFacture(id: any) {
  Swal.fire({
    title: 'Confirmation',
    text: 'Voulez-vous vraiment supprimer cette facture ?',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonText: 'Oui, supprimer',
    cancelButtonText: 'Annuler'
  }).then((result) => {
    if (result.isConfirmed) {
      this.facture.deleteFacture(id).subscribe({
        next: () => {
          // ✅ Supprimer localement SEULEMENT si la BDD a répondu OK
          this.factures = this.factures.filter((f: any) => f.id_fact !== id);
          Swal.fire({ icon: 'success', title: 'Facture supprimée avec succès !' });
        },
        error: (err) => {
          console.error('Erreur suppression:', err);
          Swal.fire({ icon: 'error', title: 'Erreur', text: 'Impossible de supprimer cette facture.' });
        }
      });
    }
  });
}

}
