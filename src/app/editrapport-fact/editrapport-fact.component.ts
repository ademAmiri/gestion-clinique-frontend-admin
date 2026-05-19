import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FactureService } from '../services/facture.service';
import { FormBuilder, Validators } from '@angular/forms';
import { PatientService } from '../services/patient.service';
import { MedecinService } from '../services/medecin.service';

@Component({
  selector: 'app-editrapport-fact',
  templateUrl: './editrapport-fact.component.html',
  styleUrls: ['./editrapport-fact.component.css']
})
export class EditrapportFactComponent {
  medecins:any
  patients:any
  fromfacture:any
  id:any
  constructor(private route: ActivatedRoute,
    private facture: FactureService,private fb:FormBuilder, private router: Router,
    private patient:PatientService,private medecin:MedecinService){
  }

ngOnInit(): void {


  this.fromfacture=this.fb.group({
      nom_pat:         ['', Validators.required],
      nom_med:          ['', Validators.required],
      nom_srv: ['', Validators.required],
      montant: ['', Validators.required]

  })

  this.id = this.route.snapshot.paramMap.get('id');



   // ← Charger les medecins depuis l'API
    this.medecins.getAllMedecins().subscribe((res: any) => {
      this.medecins = res;
    });

    // ← Charger les services depuis l'API
    this.patients.getAllPatients().subscribe((res: any) => {
      this.patients = res;
    });



  // ✅ Charger le médecin APRÈS les services
    this.facture.getOneFacture(this.id).subscribe((fact: any) => {
      console.log('facture:', fact);
    

     
      this.fromfacture.patchValue({
        
       nom_pat:fact.patient?.nom+''+fact.patient?.prenom,
       nom_med:fact.medecin?.nom+''+fact.medecin?.prenom,
       nom_srv:fact.service?.nom,
       montant:fact.montant,
       
      });
      
  
}
  
    );

      
}




}
