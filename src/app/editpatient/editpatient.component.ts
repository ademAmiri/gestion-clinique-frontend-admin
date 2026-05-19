import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { PatientService } from '../services/patient.service';
import { AbstractControl, FormBuilder, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import Swal from 'sweetalert2';
import { forkJoin, of } from 'rxjs';


// ── Validator mot de passe fort ─────────────────────────────
function passwordStrengthValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value;
    if (!value) return null;
    const errors: string[] = [];
    if (value.length < 8)          errors.push('minLength');
    if (!/[A-Z]/.test(value))      errors.push('uppercase');
    if (!/[a-z]/.test(value))      errors.push('lowercase');
    if (!/[0-9]/.test(value))      errors.push('digit');
    if (!/[^A-Za-z0-9]/.test(value)) errors.push('symbol');
    return errors.length ? { passwordStrength: errors } : null;
  };
}

@Component({
  selector: 'app-editpatient',
  templateUrl: './editpatient.component.html',
  styleUrls: ['./editpatient.component.css']
})
export class EditpatientComponent {

patients:any
formPatient:any;
id:any;
  selectedFile: File | null = null;  // ← image sélectionnée
  imagePreview: string | null = null; // ← aperçu de l'image actuelle
currentImageName: string = '';
// ← Stocker l'email original chargé depuis la BDD
  originalEmail: string = '';
// ← Stocker le mot de passe original chargé depuis la BDD
  originalMotDePasse: string = '';

constructor(private route: ActivatedRoute,
  private patient: PatientService,private fb:FormBuilder, private router: Router){
}

ngOnInit(): void {


  this.formPatient=this.fb.group({
 nom:           ['', [Validators.required, Validators.pattern(/^[a-zA-ZÀ-ÿ\s'-]+$/)]],
            prenom:        ['', [Validators.required, Validators.pattern(/^[a-zA-ZÀ-ÿ\s'-]+$/)]],
            username:         ['', [Validators.required, Validators.email]],
            motDePasse:    ['', [Validators.required, passwordStrengthValidator()]],
            telephone:     ['', [Validators.required, Validators.pattern(/^[0-9]{8}$/)]],
            nationalID:    ['', [Validators.required, Validators.pattern(/^[0-9]{8}$/)]],
            ville:         ['', Validators.required],
            sexe:          ['', Validators.required],
            dateNaissance: ['', Validators.required],
            situation:        ['', Validators.required],
            role:          ['', Validators.required],
  })

  this.id = this.route.snapshot.paramMap.get('id');



  



  // ✅ Charger le patient APRÈS les services
    this.patient.getOnePatient(this.id).subscribe((pat: any) => {
      console.log('Patient:', pat);
// ← Sauvegarder le mot de passe original
      this.originalMotDePasse = pat.motDePasseClair;

     // ← Sauvegarder l'email original
      this.originalEmail = pat.email;
      this.formPatient.patchValue({
        nom: pat.nom,
        prenom: pat.prenom,
        username: pat.username,
        motDePasse: pat.motDePasseClair,
        telephone: pat.telephone,
        nationalID: pat.nationalID,
        ville: pat.ville,
        sexe: pat.sexe,
        dateNaissance: pat.dateNaissance,
        situation: pat.situation,
        role: pat.role,
      });
      if (pat.image) {
        this.currentImageName = pat.image;  // ✅ stocker le nom de l'image actuelle
  this.imagePreview = `http://localhost:8082/images/${this.currentImageName}`; // ✅ afficher l'aperçu de l'image actuelle
  
}
    }
    );

      
}



// ── Getter utilitaire pour le template ──────────────────────
  f(field: string) { return this.formPatient.get(field); }

  // ── Messages d'erreur mot de passe ──────────────────────────
  get passwordErrors(): string[] {
    const errs = this.f('motDePasse')?.errors?.['passwordStrength'];
    if (!errs) return [];
    const map: Record<string, string> = {
      minLength:  'Au moins 8 caractères',
      uppercase:  'Au moins une majuscule',
      lowercase:  'Au moins une minuscule',
      digit:      'Au moins un chiffre',
      symbol:     'Au moins un symbole (!@#$...)',
    };
    return errs.map((e: string) => map[e]);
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

updatePatient() {
 if (this.formPatient.invalid) {
      this.formPatient.markAllAsTouched();
      Swal.fire('Erreur', 'Veuillez corriger les champs invalides.', 'warning');
      return;
    }

    const newEmail      = this.formPatient.value.username.trim().toLowerCase();
    const oldEmail      = this.originalEmail.trim().toLowerCase();
    const newMotDePasse = this.formPatient.value.motDePasse.trim();
    const oldMotDePasse = this.originalMotDePasse.trim();

    const emailChanged      = newEmail !== oldEmail;
    const motDePasseChanged = newMotDePasse !== oldMotDePasse;

    if (!emailChanged && !motDePasseChanged) {
      this.submitForm();
      return;
    }

    // ✅ Import statique — pas de import() dynamique
    const email$      = emailChanged      ? this.patient.checkEmailExists(newEmail, this.id)      : of({ exists: false });
    const motDePasse$ = motDePasseChanged ? this.patient.checkMotDePasseExists(newMotDePasse, this.id) : of({ exists: false });

    forkJoin({ username: email$, motDePasse: motDePasse$ }).subscribe({
      next: (results: any) => {
        let hasError = false;

        if (results.username?.exists) {
          this.formPatient.get('username').setErrors({ emailTaken: true });
          Swal.fire('Erreur', 'Cet email est déjà utilisé par un autre utilisateur.', 'error');
          hasError = true;
        }

        if (results.motDePasse?.exists) {
          this.formPatient.get('motDePasse').setErrors({ motDePasseTaken: true });
          if (!hasError) {
            Swal.fire('Erreur', 'Ce mot de passe est déjà utilisé par un autre utilisateur.', 'error');
          }
          hasError = true;
        }

        if (!hasError) {
          this.submitForm();
        }
      },
      error: (err: any) => {
        console.error('Erreur forkJoin:', err);
        Swal.fire('Erreur', 'Impossible de vérifier les données.', 'error');
      }
    });
  }



// ← Méthode extraite pour éviter la duplication
 private submitForm() {
  const formData = new FormData();
  const values = this.formPatient.value;

  // Ajouter tous les champs dans le FormData
  Object.keys(values).forEach(key => {
    
      formData.append(key, values[key]);
   
  });

  // Ajouter l'image si sélectionnée
  if (this.selectedFile) {
    formData.append('file', this.selectedFile);
  }

  this.patient.updatePatient(this.id, formData).subscribe({
    next: (res: any) => {
      Swal.fire({ icon: 'success', title: 'Patient modifié avec succès !' });
        this.router.navigate(['/dashborad/addpatients']);

    },
    error: (err) => {
      console.error(err);
      Swal.fire({ icon: 'error', title: 'Erreur', text: err.message });
    }
  });
}







}
