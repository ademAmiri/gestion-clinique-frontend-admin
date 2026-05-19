import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ServicemedService } from '../services/servicemed.service';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { FactureService } from '../services/facture.service';
import { PatientService } from '../services/patient.service';
import { MedecinService } from '../services/medecin.service';

@Component({
  selector: 'app-ajouter-facture',
  templateUrl: './ajouter-facture.component.html',
  styleUrls: ['./ajouter-facture.component.css']
})
export class AjouterFactureComponent {
 formFacture: any;
 patients: any[] = [];
 medecins: any[] = [];

   
    constructor(private formBuilder: FormBuilder,private service: ServicemedService,private facture:FactureService,private patient:PatientService,
      private medecin:MedecinService,
    private router: Router) { }

     ngOnInit(): void {
     
    // Initialisation du formulaire réactif
    this.formFacture = this.formBuilder.group({
      id_pat:           ['', Validators.required],
      id_med:           ['', Validators.required],
     id_srv: [{ value: '', disabled: true }],  // ← rempli auto, non modifiable
      montant:  [{ value: '', disabled: true }, Validators.required],
      
    });

    this.patient.getAllPatient().subscribe((res: any) => {
      this.patients = res;
    });

     this.medecin.getAllmedecins().subscribe((res: any) => {
      this.medecins = res;
    });
  }






onMedecinChange(event: Event): void {
  const selectedId = (event.target as HTMLSelectElement).value;

  const selectedMedecin = this.medecins.find(
    (m: any) => m.id == selectedId
  );

  console.log('Médecin sélectionné complet :', JSON.stringify(selectedMedecin)); // ← voir TOUS les champs

  // Essayer les deux noms possibles selon ce que retourne votre API
  const service = selectedMedecin?.service || selectedMedecin?.service_M || selectedMedecin?.serviceM;

  if (selectedMedecin && service) {
    this.formFacture.get('id_srv').setValue(service.nom);
    this.formFacture.get('montant').setValue(service.montant);
  } else {
    this.formFacture.get('id_srv').setValue('');
    this.formFacture.get('montant').setValue('');
    console.warn('Aucun service trouvé pour ce médecin'); // ← debug
  }
}

savefacteur(): void {
  if (this.formFacture.invalid) {
    Swal.fire('Erreur', 'Formulaire invalide', 'warning');
    return;
  }

  // getRawValue() ← récupère aussi les champs disabled
  const raw = this.formFacture.getRawValue();

  const id_med = this.formFacture.value.id_med;
  const id_pat = this.formFacture.value.id_pat;

  const formData = new FormData();
  formData.append('patient', id_pat);
  formData.append('medecin',id_med);
  

  this.facture.saveFacture(formData, id_med, id_pat).subscribe(
    (res: any) => {
      Swal.fire('Succès !', 'Facture ajoutée avec succès.', 'success');
      this.formFacture.reset();
      this.router.navigate(['/dashborad/rapportFact']);
    },
    (err: any) => {
      console.error('Erreur:', err.error);
      Swal.fire('Erreur', err.error?.message || err.message, 'error');
    }
  );
}

}
