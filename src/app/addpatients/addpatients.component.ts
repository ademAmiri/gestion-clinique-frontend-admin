import { Component } from '@angular/core';
import { PatientService } from '../services/patient.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-addpatients',
  templateUrl: './addpatients.component.html',
  styleUrls: ['./addpatients.component.css']
})
export class AddpatientsComponent {


 patients:any
  constructor(private patient:PatientService){
  }
  ngOnInit():void{
        this.getAllPatient()
}
  getAllPatient() {
   this.patient.getAllPatient().subscribe(
    (res:any)=>{
      this.patients=res
      console.log(this.patients)
    }
  )
  }

    // ── Supprimer un patient ──────────────────────────────────
  deletePatient(id: any) {
  Swal.fire({
    title: 'Confirmation',
    text: 'Voulez-vous vraiment supprimer ce patient ?',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonText: 'Oui, supprimer',
    cancelButtonText: 'Annuler'
  }).then((result) => {
    if (result.isConfirmed) {
      this.patient.deletePatient(id).subscribe({
        next: () => {
          // ✅ Supprimer localement SEULEMENT si la BDD a répondu OK
          this.patients = this.patients.filter((p: any) => p.id !== id);
          Swal.fire({ icon: 'success', title: 'Patient supprimé avec succès !' });
        },
        error: (err) => {
          console.error('Erreur suppression:', err);
          Swal.fire({ icon: 'error', title: 'Erreur', text: 'Impossible de supprimer ce patient.' });
        }
      });
    }
  });
}






}
