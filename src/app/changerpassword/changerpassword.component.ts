import { Component } from '@angular/core';
import { ProfilService } from '../services/profil.service';
import { AbstractControl, FormBuilder, ValidationErrors, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import Swal from 'sweetalert2';


// ✅ Validateur personnalisé pour confirmer le mot de passe
function passwordMatchValidator(control: AbstractControl): ValidationErrors | null {
  const motDePasse = control.get('motDePasseClair');
  const confirmer = control.get('confirmerMotDePasse');

  if (!motDePasse || !confirmer) return null;

  return motDePasse.value === confirmer.value ? null : { passwordMismatch: true };
}


// ✅ Validateur mot de passe fort
function strongPasswordValidator(control: AbstractControl): ValidationErrors | null {
  const value = control.value;
  if (!value) return null;

  const hasUpperCase = /[A-Z]/.test(value);       // Majuscule
  const hasLowerCase = /[a-z]/.test(value);       // Minuscule
  const hasNumber = /[0-9]/.test(value);          // Chiffre
  const hasSymbol = /[!@#$%^&*(),.?":{}|<>]/.test(value); // Symbole

  const errors: ValidationErrors = {};

  if (!hasUpperCase) errors['noUpperCase'] = true;
  if (!hasLowerCase) errors['noLowerCase'] = true;
  if (!hasNumber) errors['noNumber'] = true;
  if (!hasSymbol) errors['noSymbol'] = true;

  return Object.keys(errors).length > 0 ? errors : null;
}

@Component({
  selector: 'app-changerpassword',
  templateUrl: './changerpassword.component.html',
  styleUrls: ['./changerpassword.component.css']
})
export class ChangerpasswordComponent {
  admin:any
  formAdmin :any;
id:any;
   constructor(
    private adminService: ProfilService,
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.formAdmin = this.fb.group({
       motDePasseClair: ['', [
    Validators.required,
    Validators.minLength(8),   // ✅ Minimum 8 pour un mot de passe fort
    strongPasswordValidator    // ✅ Validateur personnalisé
  ]],
      confirmerMotDePasse: ['', Validators.required],
    }, { validators: passwordMatchValidator });
   

    // ✅ Essayer d'abord de récupérer l'id depuis la route
    this.id = this.route.snapshot.paramMap.get('id');

    // ✅ Si pas d'id dans la route, on charge tous les admins et on prend le premier
    if (!this.id) {
      this.getAll();
    } else {
      this.adminService.getOneAdmin(this.id).subscribe((res: any) => {
        this.admin = [res]; // ✅ Mettre dans un tableau pour le *ngFor
      });
    }
  }

  getAll() {
    this.adminService.getAll().subscribe((res: any) => {
      this.admin = res;
      // ✅ Récupérer l'id du premier admin si pas dans la route
      if (!this.id && this.admin.length > 0) {
        this.id = this.admin[0].id;
      }
      console.log('Admin ID:', this.id);
    });


    
  }
    // ✅ Getters pour simplifier l'accès dans le HTML
  get motDePasseClair() { return this.formAdmin.get('motDePasseClair'); }
  get confirmerMotDePasse() { return this.formAdmin.get('confirmerMotDePasse'); }
  get passwordMismatch() { return this.formAdmin.hasError('passwordMismatch') && this.confirmerMotDePasse?.touched; }

  updatePassword() {
    if (this.formAdmin.invalid) return;

    // ✅ Vérification que l'id existe avant l'appel
    if (!this.id) {
      Swal.fire({ icon: 'error', title: 'Erreur', text: 'ID admin introuvable.' });
      return;
    }

    const formData = new FormData();
    // ✅ Envoyer UNIQUEMENT motDePasseClair, pas confirmerMotDePasse
  formData.append('motDePasseClair', this.formAdmin.value.motDePasseClair);

    this.adminService.updatePassword(this.id, formData).subscribe({
      next: (res: any) => {
        Swal.fire({ icon: 'success', title: 'Mot de passe mis à jour avec succès!' });
         // ✅ Recharger l'admin pour afficher le nouveau mot de passe clair
      this.adminService.getOneAdmin(this.id).subscribe((updated: any) => {
        this.admin = [updated];
      });

      // ✅ Réinitialiser le formulaire
      this.formAdmin.reset();
      },
      error: (err) => {
        console.error(err);
        Swal.fire({ icon: 'error', title: 'Erreur', text: err.message });
      }
    });
  }
    

}
