import { Component } from '@angular/core';
import Swal from 'sweetalert2';
import { ServicemedService } from '../services/servicemed.service';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-edit-service',
  templateUrl: './edit-service.component.html',
  styleUrls: ['./edit-service.component.css']
})
export class EditServiceComponent {


services:any
formService:any;
id:any;
  selectedFile: File | null = null;  // ← image sélectionnée
  imagePreview: string | null = null; // ← aperçu de l'image actuelle
currentImageName: string = '';

constructor(private route: ActivatedRoute,
  private service: ServicemedService,private fb:FormBuilder, private router: Router){
}

ngOnInit(): void {


  this.formService=this.fb.group({
nom:['',Validators.required],
montant:['',Validators.required],

  })

  this.id = this.route.snapshot.paramMap.get('id');



  



  // ✅ Charger le service APRÈS les services
    this.service.getOneService(this.id).subscribe((s: any) => {
      console.log('Service:', s);

      this.formService.patchValue({
        nom: s.nom,
        montant:s.montant,
       
      });
      if (s.image) {
        this.currentImageName = s.image;  // ✅ stocker le nom de l'image actuelle
  this.imagePreview = `http://localhost:8082/images/${this.currentImageName}`; // ✅ afficher l'aperçu de l'image actuelle
  
}
    }
    );

      
}



// ← Gérer la sélection d'une nouvelle image
  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.selectedFile = file;
      // Aperçu local de la nouvelle image
      const reader = new FileReader();
      reader.onload = () => {
        this.imagePreview = reader.result as string;
      };
      reader.readAsDataURL(file);
    }
  }

updateService() {
  if (this.formService.invalid) return;

  const formData = new FormData();
  const values = this.formService.value;

  // Ajouter tous les champs dans le FormData
  Object.keys(values).forEach(key => {
    
      formData.append(key, values[key]);
   
  });

  // Ajouter l'image si sélectionnée
  if (this.selectedFile) {
    formData.append('file', this.selectedFile);
  }

  this.service.updateService(this.id, formData).subscribe({
    next: (res: any) => {
      Swal.fire({ icon: 'success', title: 'Service modifié avec succès !' });
        this.router.navigate(['/dashborad/addservices']);

    },
    error: (err) => {
      console.error(err);
      Swal.fire({ icon: 'error', title: 'Erreur', text: err.message });
    }
  });
}



  

}
