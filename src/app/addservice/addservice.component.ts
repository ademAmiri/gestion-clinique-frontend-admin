import { Component } from '@angular/core';
import Swal from 'sweetalert2';
import { ServicemedService } from '../services/servicemed.service';
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-addservice',
  templateUrl: './addservice.component.html',
  styleUrls: ['./addservice.component.css']
})
export class AddserviceComponent {


 formService: any;
    fileToUpload: Array<File> = []; 
    selectedFile: File | null = null;  // ← image sélectionnée
     imagePreview: string | null = null; // ← aperçu de l'image actuelle
    constructor(private formBuilder: FormBuilder,private service: ServicemedService,
    private router: Router) { }

     ngOnInit(): void {
     
    // Initialisation du formulaire réactif
    this.formService = this.formBuilder.group({
      nom:           ['', Validators.required],
      montant:           ['', Validators.required],
      
    });
    

      
  }





   
   onFileSelected(event: any) {
  const file = event.target.files[0];
  if (file) {
    this.selectedFile = file;
    const reader = new FileReader();
    reader.onload = () => {
      this.imagePreview = reader.result as string; // ✅ met à jour l'aperçu
    };
    reader.readAsDataURL(file);
  }
}


  // ── Ajouter un Service ────────────────────────────────────
  saveService() {
    if (this.formService.invalid) {
    Swal.fire('Erreur', 'Formulaire invalide', 'warning');
    return;
  }
     // Préparer les données du formulaire
    const formData = new FormData();
    formData.append('nom', this.formService.value.nom);
    formData.append('montant', this.formService.value.montant);

    // ✅ Utiliser selectedFile au lieu de fileToUpload
  if (this.selectedFile) {
    formData.append('file', this.selectedFile);
  }
  

      // Envoyer le formulaire au backend
    this.service.saveService(formData).subscribe(
      (res: any) => {
        console.log('Service ajouté :', res);
        Swal.fire('Succès !', 'Service ajouté avec succès.', 'success');
        this.formService.reset();
         this.selectedFile = null;
      this.imagePreview = null;
        this.router.navigate(['/dashborad/addservices']);
      },
      (err: any) => {
      console.error('Status:', err.status);
  console.error('Message:', err.error);  // ✅ voir le message exact
  Swal.fire('Erreur', err.error?.message || err.message, 'error');
        
      }
    );
  }




}
