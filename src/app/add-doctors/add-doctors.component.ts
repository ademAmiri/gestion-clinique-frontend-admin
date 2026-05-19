import { Component, OnInit } from '@angular/core';
import Swal from 'sweetalert2'; 
import { MedecinService } from '../services/medecin.service';
import { AbstractControl, AsyncValidator, AsyncValidatorFn, FormBuilder, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { catchError, debounceTime, distinctUntilChanged, map, Observable, of, switchMap, take } from 'rxjs';


// ── Validator async email unique ────────────────────────────
function emailUniqueValidator(medecinService: MedecinService): AsyncValidatorFn {
  return (control: AbstractControl): Observable<ValidationErrors | null> => {
    if (!control.value) return of(null);
    return of(control.value).pipe(
      debounceTime(500),
      distinctUntilChanged(),
      switchMap(username => medecinService.checkEmail(username)),
      map(exists => exists ? { emailTaken: true } : null),
      catchError(() => of(null)),
      take(1)
    );
  };
}

// ── Validator async mot de passe unique ─────────────────────
function motDePasseUniqueValidator(medecinService: MedecinService): AsyncValidatorFn {
  return (control: AbstractControl): Observable<ValidationErrors | null> => {
    if (!control.value) return of(null);
    return of(control.value).pipe(
      debounceTime(500),
      distinctUntilChanged(),
      switchMap(mdp => medecinService.checkMotDePasse(mdp)),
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
  selector: 'app-add-doctors',
  templateUrl: './add-doctors.component.html',
  styleUrls: ['./add-doctors.component.css']
})
export class AddDoctorsComponent implements OnInit {
   formMedecin: any;
    fileToUpload: Array<File> = []; 
    services: any[] = []; 
    selectedFile: File | null = null;  // ← image sélectionnée
     imagePreview: string | null = null; // ← aperçu de l'image actuelle
    constructor(private formBuilder: FormBuilder,private medecin: MedecinService,
    private router: Router) { }

      ngOnInit(): void {
    this.formMedecin = this.formBuilder.group({
      nom:           ['', [Validators.required, Validators.pattern(/^[a-zA-ZÀ-ÿ\s'-]+$/)]],
      prenom:        ['', [Validators.required, Validators.pattern(/^[a-zA-ZÀ-ÿ\s'-]+$/)]],
      
      motDePasse: ['',[Validators.required, passwordStrengthValidator()],[motDePasseUniqueValidator(this.medecin)] // ← async validator
  ],

     username: ['',[Validators.required, Validators.email], [emailUniqueValidator(this.medecin)]      // ← async validator
  ],

      telephone:     ['', [Validators.required, Validators.pattern(/^[0-9]{8}$/)]],
      nationalID:    ['', [Validators.required, Validators.pattern(/^[0-9]{8}$/)]],
      ville:         ['', Validators.required],
      sexe:          ['', Validators.required],
      dateNaissance: ['', Validators.required],
      specialite:    ['', [Validators.required, Validators.pattern(/^[a-zA-ZÀ-ÿ\s'-]+$/)]],
      id_srv:        ['', Validators.required],
      role:          ['', Validators.required],
    });

    this.medecin.getAllservices().subscribe((res: any) => {
      this.services = res;
    });
  }

  // ── Getter utilitaire pour le template ──────────────────────
  f(field: string) { return this.formMedecin.get(field); }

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
      reader.onload = () => { this.imagePreview = reader.result as string; };
      reader.readAsDataURL(file);
    }
  }

  saveMedecin() {
    if (this.formMedecin.invalid) {
      this.formMedecin.markAllAsTouched();
      Swal.fire('Erreur', 'Veuillez corriger les champs invalides.', 'warning');
      return;
    }
    const id_srv = this.formMedecin.value.id_srv;
    const formData = new FormData();
    ['nom','prenom','username','motDePasse','telephone','nationalID',
     'ville','sexe','dateNaissance','role','specialite'].forEach(key => {
      formData.append(key, this.formMedecin.value[key]);
    });
    formData.append('service_M', id_srv);
    if (this.selectedFile) formData.append('file', this.selectedFile);

    this.medecin.saveMedecin(formData, id_srv).subscribe(
      (res: any) => {
        Swal.fire('Succès !', 'Médecin ajouté avec succès.', 'success');
        this.formMedecin.reset();
        this.selectedFile = null;
        this.imagePreview = null;
        this.router.navigate(['/dashborad/addDoctor']);
      },
      (err: any) => {
        Swal.fire('Erreur', 'Une erreur est survenue.', 'error');
      }
    );
  }

  
}
