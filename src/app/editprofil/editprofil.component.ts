import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProfilService } from '../services/profil.service';
import { FormBuilder, Validators } from '@angular/forms';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-editprofil',
  templateUrl: './editprofil.component.html',
  styleUrls: ['./editprofil.component.css']
})
export class EditprofilComponent {


  admin:any
  formAdmin:any;
  id:any;
    selectedFile: File | null = null;  // ← image sélectionnée
    imagePreview: string | null = null; // ← aperçu de l'image actuelle
  currentImageName: string = '';
  
  constructor(private route: ActivatedRoute,
    private adminService: ProfilService,private fb:FormBuilder, private router: Router){
  }
  
  ngOnInit(): void {
  
  
    this.formAdmin=this.fb.group({
  nom:['',Validators.required],
  prenom:['',Validators.required],
  email:['',Validators.required],
  telephone:['',Validators.required],
  nationalID:['',Validators.required],
  ville:['',Validators.required],
  dateNaissance:['',Validators.required],
    })
  
    this.id = this.route.snapshot.paramMap.get('id');
  
  
  
    
  
  
  
    // ✅ Charger le patient APRÈS les services
      this.adminService.getOneAdmin(this.id).subscribe((ad: any) => {
        console.log('Admin:', ad);
  
        this.formAdmin.patchValue({
          nom: ad.nom,
          prenom: ad.prenom,
          email: ad.email,
          telephone: ad.telephone,
          nationalID: ad.nationalID,
          ville: ad.ville,
          sexe: ad.sexe,
          dateNaissance: ad.dateNaissance,
      
        });
        if (ad.image) {
          this.currentImageName = ad.image;  // ✅ stocker le nom de l'image actuelle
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
  
  updateAdmin() {
    if (this.formAdmin.invalid) return;
  
    const formData = new FormData();
    const values = this.formAdmin .value;
  
    // Ajouter tous les champs dans le FormData
    Object.keys(values).forEach(key => {
      
        formData.append(key, values[key]);
     
    });
  
    // Ajouter l'image si sélectionnée
    if (this.selectedFile) {
      formData.append('file', this.selectedFile);
    }
  
    this.adminService.updateAdmin(this.id, formData).subscribe({
      next: (res: any) => {
        Swal.fire({ icon: 'success', title: 'Admin modifié avec succès !' });
          this.router.navigate(['/dashborad/profil']);
  
      },
      error: (err) => {
        console.error(err);
        Swal.fire({ icon: 'error', title: 'Erreur', text: err.message });
      }
    });
  }

}
