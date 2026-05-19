import { Component } from '@angular/core';
import { AbstractControl, AsyncValidatorFn, FormBuilder, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { PatientService } from '../services/patient.service';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { catchError, debounceTime, distinctUntilChanged, map, Observable, of, switchMap, take } from 'rxjs';





// ── Validator async email unique ────────────────────────────
function emailUniqueValidator(patientService: PatientService): AsyncValidatorFn {
  return (control: AbstractControl): Observable<ValidationErrors | null> => {
    if (!control.value) return of(null);
    return of(control.value).pipe(
      debounceTime(500),
      distinctUntilChanged(),
      switchMap(username => patientService.checkEmail(username)),
      map(exists => exists ? { emailTaken: true } : null),
      catchError(() => of(null)),
      take(1)
    );
  };
}

// ── Validator async mot de passe unique ─────────────────────
function motDePasseUniqueValidator(patientService: PatientService): AsyncValidatorFn {
  return (control: AbstractControl): Observable<ValidationErrors | null> => {
    if (!control.value) return of(null);
    return of(control.value).pipe(
      debounceTime(500),
      distinctUntilChanged(),
      switchMap(mdp => patientService.checkMotDePasse(mdp)),
      map(exists => exists ? { mdpTaken: true } : null),
      catchError(() => of(null)),
      take(1)
    );
  };
}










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
  selector: 'app-addpatient',
  templateUrl: './addpatient.component.html',
  styleUrls: ['./addpatient.component.css']
})
export class AddpatientComponent {
   formPatient: any;
    fileToUpload: Array<File> = []; 
    selectedFile: File | null = null;  // ← image sélectionnée
     imagePreview: string | null = null; // ← aperçu de l'image actuelle
    constructor(private formBuilder: FormBuilder,private patient: PatientService,
    private router: Router) { }

     ngOnInit(): void {
     
    // Initialisation du formulaire réactif
    this.formPatient = this.formBuilder.group({
      nom:           ['', [Validators.required, Validators.pattern(/^[a-zA-ZÀ-ÿ\s'-]+$/)]],
            prenom:        ['', [Validators.required, Validators.pattern(/^[a-zA-ZÀ-ÿ\s'-]+$/)]],
            motDePasse: ['',[Validators.required, passwordStrengthValidator()],[motDePasseUniqueValidator(this.patient)] // ← async validator
             ],
           
                username: ['',[Validators.required, Validators.email], [emailUniqueValidator(this.patient)]      // ← async validator
             ],
            telephone:     ['', [Validators.required, Validators.pattern(/^[0-9]{8}$/)]],
            nationalID:    ['', [Validators.required, Validators.pattern(/^[0-9]{8}$/)]],
            ville:         ['', Validators.required],
            sexe:          ['', Validators.required],
            dateNaissance: ['', Validators.required],
            situation:        ['', Validators.required],
            role:          ['', Validators.required],
      
    });
    

      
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


  // ── Ajouter un Patient ────────────────────────────────────
  savePatient() {
    if (this.formPatient.invalid) {
          this.formPatient.markAllAsTouched();
          Swal.fire('Erreur', 'Veuillez corriger les champs invalides.', 'warning');
          return;
        }
     // Préparer les données du formulaire
    const formData = new FormData();
    formData.append('nom', this.formPatient.value.nom);
    formData.append('prenom', this.formPatient.value.prenom);
    formData.append('username', this.formPatient.value.username);
    formData.append('motDePasse', this.formPatient.value.motDePasse);
    formData.append('telephone', this.formPatient.value.telephone);
    formData.append('nationalID', this.formPatient.value.nationalID);
    formData.append('ville', this.formPatient.value.ville);
    formData.append('sexe', this.formPatient.value.sexe);
    formData.append('dateNaissance', this.formPatient.value.dateNaissance);
    formData.append('role', this.formPatient.value.role);
    formData.append('situation', this.formPatient.value.situation);

    // ✅ Utiliser selectedFile au lieu de fileToUpload
  if (this.selectedFile) {
    formData.append('file', this.selectedFile);
  }
  

      // Envoyer le formulaire au backend
    this.patient.savePatient(formData).subscribe(
      (res: any) => {
        console.log('Patient ajouté :', res);
        Swal.fire('Succès !', 'Patient ajouté avec succès.', 'success');
        this.formPatient.reset();
         this.selectedFile = null;
      this.imagePreview = null;
        this.router.navigate(['/dashborad/addpatients']);
      },
      (err: any) => {
        console.error('Erreur :', err);
        Swal.fire('Erreur', 'Une erreur est survenue.', 'error');
      }
    );
  }
}
