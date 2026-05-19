import { Component } from '@angular/core';
import { AbstractControl, AsyncValidatorFn, FormBuilder, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { SecretaireService } from '../services/secretaire.service';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { catchError, debounceTime, distinctUntilChanged, map, Observable, of, switchMap, take } from 'rxjs';






// ── Validator async email unique ────────────────────────────
function emailUniqueValidator(medecinSecretaire: SecretaireService): AsyncValidatorFn {
  return (control: AbstractControl): Observable<ValidationErrors | null> => {
    if (!control.value) return of(null);
    return of(control.value).pipe(
      debounceTime(500),
      distinctUntilChanged(),
      switchMap(username => medecinSecretaire.checkEmail(username)),
      map(exists => exists ? { emailTaken: true } : null),
      catchError(() => of(null)),
      take(1)
    );
  };
}

// ── Validator async mot de passe unique ─────────────────────
function motDePasseUniqueValidator(medecinSecretaire: SecretaireService): AsyncValidatorFn {
  return (control: AbstractControl): Observable<ValidationErrors | null> => {
    if (!control.value) return of(null);
    return of(control.value).pipe(
      debounceTime(500),
      distinctUntilChanged(),
      switchMap(mdp => medecinSecretaire.checkMotDePasse(mdp)),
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
  selector: 'app-addsects',
  templateUrl: './addsects.component.html',
  styleUrls: ['./addsects.component.css']
})
export class AddsectsComponent {
  formSecretaire: any;
      fileToUpload: Array<File> = []; 
      services: any[] = []; 
      selectedFile: File | null = null;  // ← image sélectionnée
       imagePreview: string | null = null; // ← aperçu de l'image actuelle
      constructor(private formBuilder: FormBuilder,private secretaire: SecretaireService,
      private router: Router) { }
  
       ngOnInit(): void {
       
      // Initialisation du formulaire réactif
      this.formSecretaire = this.formBuilder.group({
        nom:           ['', [Validators.required, Validators.pattern(/^[a-zA-ZÀ-ÿ\s'-]+$/)]],
              prenom:        ['', [Validators.required, Validators.pattern(/^[a-zA-ZÀ-ÿ\s'-]+$/)]],
               motDePasse: ['',[Validators.required, passwordStrengthValidator()],[motDePasseUniqueValidator(this.secretaire)] // ← async validator
                ],
              
                   username: ['',[Validators.required, Validators.email], [emailUniqueValidator(this.secretaire)]      // ← async validator
                ],
              telephone:     ['', [Validators.required, Validators.pattern(/^[0-9]{8}$/)]],
              nationalID:    ['', [Validators.required, Validators.pattern(/^[0-9]{8}$/)]],
              ville:         ['', Validators.required],
              sexe:          ['', Validators.required],
              dateNaissance: ['', Validators.required],
              id_srv:        ['', Validators.required],
              role:          ['', Validators.required],
      });
      
      // Charger la liste des services depuis la base de données
      this.secretaire.getAllservices().subscribe(
        (res: any) => {
          this.services = res;
          console.log('Services chargés :', this.services);
        });
  
        
    }
  
   // ── Getter utilitaire pour le template ──────────────────────
  f(field: string) { return this.formSecretaire.get(field); }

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
  
  
    // ── Ajouter un médecin ────────────────────────────────────
    saveSecretaire() {
      if (this.formSecretaire.invalid) {
            this.formSecretaire.markAllAsTouched();
            Swal.fire('Erreur', 'Veuillez corriger les champs invalides.', 'warning');
            return;
          }
       // Récupérer l'id du service sélectionné (clé primaire)
      const id_srv = this.formSecretaire.value.id_srv;
      const formData = new FormData();
      formData.append('nom', this.formSecretaire.value.nom);
      formData.append('prenom', this.formSecretaire.value.prenom);
      formData.append('username', this.formSecretaire.value.username);
      formData.append('motDePasse', this.formSecretaire.value.motDePasse);
      formData.append('telephone', this.formSecretaire.value.telephone);
      formData.append('nationalID', this.formSecretaire.value.nationalID);
      formData.append('ville', this.formSecretaire.value.ville);
      formData.append('sexe', this.formSecretaire.value.sexe);
      formData.append('dateNaissance', this.formSecretaire.value.dateNaissance);
      formData.append('role', this.formSecretaire.value.role);
      formData.append('service', this.formSecretaire.value.id_srv);
      
  
      if (this.selectedFile) {
    formData.append('file', this.selectedFile);
  }
    
  
        // nom_srv est passé en PathVariable, PAS dans le FormData
      this.secretaire.saveSecretaire(formData, id_srv).subscribe(
        (res: any) => {
          console.log('Secrétaire ajouté :', res);
          Swal.fire('Succès !', 'Secrétaire ajouté avec succès.', 'success');
          this.formSecretaire.reset();
            this.selectedFile = null;
          this.imagePreview = null;
          this.router.navigate(['/dashborad/addsect']);
        },
        (err: any) => {
          console.error('Erreur :', err);
          Swal.fire('Erreur', 'Une erreur est survenue.', 'error');
        }
      );
    }

}
