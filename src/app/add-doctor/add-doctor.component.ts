import { Component } from '@angular/core';
import { MedecinService } from '../services/medecin.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-add-doctor',
  templateUrl: './add-doctor.component.html',
  styleUrls: ['./add-doctor.component.css']
})
export class AddDoctorComponent {
  medecins:any
  constructor(private medecin:MedecinService){
  }
  ngOnInit():void{
        this.getAllmedecins()
}
  getAllmedecins() {
   this.medecin.getAllmedecins().subscribe(
    (res:any)=>{
      this.medecins=res
      console.log(this.medecins)
    }
  )
  }

    // ── Supprimer un médecin ──────────────────────────────────
     
    deleteMedecin(id: any) {
    Swal.fire({
      title: 'Confirmation',
      text: 'Voulez-vous vraiment supprimer ce médecin ?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Oui, supprimer',
      cancelButtonText: 'Annuler'
    }).then((result) => {
      if (result.isConfirmed) {
        this.medecin.deleteMedecin(id).subscribe({
          next: () => {
            // ✅ Supprimer localement SEULEMENT si la BDD a répondu OK
            this.medecins = this.medecins.filter((m: any) => m.id !== id);
            Swal.fire({ icon: 'success', title: 'Médecin supprimé avec succès !' });
          },
          error: (err) => {
            console.error('Erreur suppression:', err);
            Swal.fire({ icon: 'error', title: 'Erreur', text: 'Impossible de supprimer ce médecin.' });
          }
        });
      }
    });
  }
  

}
