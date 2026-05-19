import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MainAdminComponent } from './main-admin/main-admin.component';
import { AddDoctorComponent } from './add-doctor/add-doctor.component';
import { AddDoctorsComponent } from './add-doctors/add-doctors.component';
import { EditDoctorComponent } from './edit-doctor/edit-doctor.component';
import { DeleteDoctorComponent } from './delete-doctor/delete-doctor.component';
import { ListRdvComponent } from './list-rdv/list-rdv.component';
import { AddsectComponent } from './addsect/addsect.component';
import { AddsectsComponent } from './addsects/addsects.component';
import { EditsectComponent } from './editsect/editsect.component';
import { AddpatientsComponent } from './addpatients/addpatients.component';
import { AddpatientComponent } from './addpatient/addpatient.component';
import { EditpatientComponent } from './editpatient/editpatient.component';
import { AddserviceComponent } from './addservice/addservice.component';
import { AddservicesComponent } from './addservices/addservices.component';
import { EditServiceComponent } from './edit-service/edit-service.component';
import { GereAgendaComponent } from './gere-agenda/gere-agenda.component';
import { SettingComponent } from './setting/setting.component';
import { RviewComponent } from './rview/rview.component';
import { ProfilComponent } from './profil/profil.component';
import { ChangerpasswordComponent } from './changerpassword/changerpassword.component';
import { EditprofilComponent } from './editprofil/editprofil.component';
import { RapportFactComponent } from './rapport-fact/rapport-fact.component';
import { EditrapportFactComponent } from './editrapport-fact/editrapport-fact.component';
import { AddrapportFactComponent } from './addrapport-fact/addrapport-fact.component';
import { FacteurComponent } from './facteur/facteur.component';
import { LoginAdminComponent } from './login-admin/login-admin.component';
import { AjouterFactureComponent } from './ajouter-facture/ajouter-facture.component';
import { DashboradComponent } from './dashborad/dashborad.component';
import { ForgatPasswordComponent } from './forgat-password/forgat-password.component';
import { RegisterComponent } from './register/register.component';


const routes: Routes = [
   { path: '', component: LoginAdminComponent },
   { path: 'login', component: LoginAdminComponent },
   { path: 'forgot-password', component: ForgatPasswordComponent },
   { path: 'register', component: RegisterComponent },
   { path: 'dashborad', component: DashboradComponent, children: [
  { path: '', redirectTo: 'mainAdmin', pathMatch: 'full' },
  { path: 'mainAdmin', component: MainAdminComponent },
  { path: 'addDoctor', component: AddDoctorComponent },
  { path: 'addDoctors', component: AddDoctorsComponent },
  { path: 'editDoctor/:id', component: EditDoctorComponent },
  { path: 'deleteDoctor', component: DeleteDoctorComponent },
  { path: 'listrdv', component: ListRdvComponent },
  { path: 'addsect', component: AddsectComponent },
  { path: 'addsects', component: AddsectsComponent },
  { path: 'editsect/:id', component: EditsectComponent },
  { path: 'addpatients', component: AddpatientsComponent},
  { path: 'addpatient', component: AddpatientComponent },
  { path: 'editpatient/:id', component: EditpatientComponent },
  { path: 'addservice', component: AddserviceComponent },
  { path: 'addservices', component: AddservicesComponent },
  { path: 'editService/:id', component: EditServiceComponent },
  { path: 'gereAgenda', component: GereAgendaComponent },
  { path: 'setting', component: SettingComponent },
  { path: 'reviews', component: RviewComponent },
  { path: 'profil', component: ProfilComponent },
  { path: 'changerPassword', component: ChangerpasswordComponent },
  { path: 'editProfil/:id', component: EditprofilComponent },
  { path: 'rapportFact', component: RapportFactComponent },
  { path: 'editrapportFact/:id', component: EditrapportFactComponent },
  { path: 'addrapportFact', component: AddrapportFactComponent },
  { path: 'fact', component: FacteurComponent },
  { path: 'ajouterFacture', component: AjouterFactureComponent },
  ] },
  

  
   { path: '**', redirectTo: '' }
  
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
