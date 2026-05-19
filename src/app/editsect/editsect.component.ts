import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import Swal from 'sweetalert2';
import { SecretaireService } from '../services/secretaire.service';
import { AbstractControl, FormBuilder, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';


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
  selector: 'app-editsect',
  templateUrl: './editsect.component.html',
  styleUrls: ['./editsect.component.css']
})
export class EditsectComponent {



  secretaires:any
  formSecretaire:any;
  id:any;
  services: any[] = [];        // ← liste des services
    selectedFile: File | null = null;  // ← image sélectionnée
    imagePreview: string | null = null; // ← aperçu de l'image actuelle
  currentImageName: string = '';
  // ← Stocker l'email original chargé depuis la BDD
  originalEmail: string = '';

  // ← Stocker le mot de passe original chargé depuis la BDD
  originalMotDePasse: string = '';
  
  constructor(private route: ActivatedRoute,
    private secretaire: SecretaireService,private fb:FormBuilder, private router: Router){
  }
  
  ngOnInit(): void {
  
  
    this.formSecretaire=this.fb.group({
  nom:     ['', [Validators.required, Validators.pattern(/^[a-zA-ZÀ-ÿ\s'-]+$/)]],
        prenom:        ['', [Validators.required, Validators.pattern(/^[a-zA-ZÀ-ÿ\s'-]+$/)]],
        username:         ['', [Validators.required, Validators.email]],
       motDePasse:    ['', [Validators.required, passwordStrengthValidator()]],
        telephone:     ['', [Validators.required, Validators.pattern(/^[0-9]{8}$/)]],
        nationalID:    ['', [Validators.required, Validators.pattern(/^[0-9]{8}$/)]],
        ville:         ['', Validators.required],
        sexe:          ['', Validators.required],
        dateNaissance: ['', Validators.required],
        id_srv:        ['', Validators.required],
        role:          ['', Validators.required],
    })
  
    this.id = this.route.snapshot.paramMap.get('id');
  
  
  
     // ← Charger les services depuis l'API
      this.secretaire.getAllservices().subscribe((res: any) => {
        this.services = res;
      });
  
  
  
    // ✅ Charger le secretaire APRÈS les services
      this.secretaire.getOneSecretaire(this.id).subscribe((sec: any) => {
        console.log('Secrétaire:', sec);
        // ← Sauvegarder le mot de passe original
      this.originalMotDePasse = sec.motDePasseClair;
   // ← Sauvegarder l'email original
      this.originalEmail = sec.username;
        this.formSecretaire.patchValue({
          nom: sec.nom,
          prenom: sec.prenom,
          username: sec.username,
           motDePasse: sec.motDePasseClair,
          telephone: sec.telephone,
          nationalID: sec.nationalID,
          ville: sec.ville,
          sexe: sec.sexe,
          dateNaissance: sec.dateNaissance,
          role: sec.role,
          // ✅ Extraire l'id du service imbriqué
          id_srv: sec.service?.id ?? sec.id_srv ?? ''
        });
        if (sec.image) {
          this.currentImageName = sec.image;  // ✅ stocker le nom de l'image actuelle
    this.imagePreview = `http://localhost:8082/images/${this.currentImageName}`; // ✅ afficher l'aperçu de l'image actuelle
    
  }
      }
      );
  
        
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
  
  updateSecretaire() {
     if (this.formSecretaire.invalid) {
            this.formSecretaire.markAllAsTouched();
            Swal.fire('Erreur', 'Veuillez corriger les champs invalides.', 'warning');
            return;
          }


const newEmail      = this.formSecretaire.value.username.trim().toLowerCase();
  const oldEmail      = this.originalEmail.trim().toLowerCase();
  const newMotDePasse = this.formSecretaire.value.motDePasse.trim();
  const oldMotDePasse = this.originalMotDePasse.trim();

  const emailChanged      = newEmail !== oldEmail;
  const motDePasseChanged = newMotDePasse !== oldMotDePasse;

  // ✅ Aucun changement → soumettre directement
  if (!emailChanged && !motDePasseChanged) {
    this.submitForm();
    return;
  }

  // ✅ Vérifier email ET mot de passe en parallèle avec forkJoin
  const checks: any = {};

  if (emailChanged) {
    checks.username = this.secretaire.checkEmailExists(newEmail, this.id);
  }
  if (motDePasseChanged) {
    checks.motDePasse = this.secretaire.checkMotDePasseExists(newMotDePasse, this.id);
  }

  // Utiliser forkJoin pour attendre les deux réponses
  import('rxjs').then(({ forkJoin, of }) => {
    const email$      = checks.username      ?? of({ exists: false });
    const motDePasse$ = checks.motDePasse ?? of({ exists: false });

    forkJoin({ username: email$, motDePasse: motDePasse$ }).subscribe({
      next: (results: any) => {
        let hasError = false;

        // ✅ Vérifier email
        if (results.username.exists) {
          this.formSecretaire.get('username').setErrors({ emailTaken: true });
          Swal.fire('Erreur', 'Cet email est déjà utilisé par un autre utilisateur.', 'error');
          hasError = true;
        }

        // ✅ Vérifier mot de passe
        if (results.motDePasse.exists) {
          this.formSecretaire.get('motDePasse').setErrors({ motDePasseTaken: true });
          if (!hasError) {
            Swal.fire('Erreur', 'Ce mot de passe est déjà utilisé par un autre utilisateur.', 'error');
          }
          hasError = true;
        }

        // ✅ Aucune erreur → soumettre
        if (!hasError) {
          this.submitForm();
        }
      },
      error: (err: any) => {
        console.error(err);
        Swal.fire('Erreur', 'Impossible de vérifier les données.', 'error');
      }
    });
  });
}



   // ← Méthode extraite pour éviter la duplication
    private submitForm() {
       const formData = new FormData();
       const values = this.formSecretaire.value;
   
       Object.keys(values).forEach(key => {
         if (key === 'id_srv') {
           const srvId = values[key]?.id ?? values[key];
           if (srvId) formData.append('id_srv', srvId.toString());
         } else if (key === 'motDePasse') {
           // ✅ S'assurer que le champ s'appelle bien "motDePasse" côté backend
           if (values[key]) formData.append('motDePasse', values[key]);
         } else if (values[key] !== null && values[key] !== undefined) {
           formData.append(key, values[key]);
         }
       });
   
       if (this.selectedFile) {
         formData.append('file', this.selectedFile);
       }
   
       this.secretaire.updateSecretaire(this.id, formData).subscribe({
         next: () => {
           Swal.fire({ icon: 'success', title: 'Secrétaire modifié avec succès !' });
           this.router.navigate(['/dashborad/addsect']);
         },
         error: (err) => {
           console.error(err);
           Swal.fire({ icon: 'error', title: 'Erreur', text: err.message });
         }
       });
   }
}
