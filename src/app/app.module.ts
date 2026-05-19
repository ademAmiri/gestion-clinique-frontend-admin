import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { DashboradComponent } from './dashborad/dashborad.component';
import { HeaderComponent } from './header/header.component';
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
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { SettingComponent } from './setting/setting.component';
import { RviewComponent } from './rview/rview.component';
import { ProfilComponent } from './profil/profil.component';
import { ChangerpasswordComponent } from './changerpassword/changerpassword.component';
import { EditprofilComponent } from './editprofil/editprofil.component';
import { RapportFactComponent } from './rapport-fact/rapport-fact.component';
import { EditrapportFactComponent } from './editrapport-fact/editrapport-fact.component';
import { AddrapportFactComponent } from './addrapport-fact/addrapport-fact.component';
import { LoginAdminComponent } from './login-admin/login-admin.component';
import { FacteurComponent } from './facteur/facteur.component';
import { AjouterFactureComponent } from './ajouter-facture/ajouter-facture.component';
import { ForgatPasswordComponent } from './forgat-password/forgat-password.component';
import { RegisterComponent } from './register/register.component';

import { FullCalendarModule } from '@fullcalendar/angular';

@NgModule({
  declarations: [
    AppComponent,
    DashboradComponent,
    HeaderComponent,
    MainAdminComponent,
    AddDoctorComponent,
    AddDoctorsComponent,
    EditDoctorComponent,
    DeleteDoctorComponent,
    ListRdvComponent,
    AddsectComponent,
    AddsectsComponent,
    EditsectComponent,
    AddpatientsComponent,
    AddpatientComponent,
    EditpatientComponent,
    AddserviceComponent,
    AddservicesComponent,
    EditServiceComponent,
    GereAgendaComponent,
    SettingComponent,
    RviewComponent,
    ProfilComponent,
    ChangerpasswordComponent,
    EditprofilComponent,
    RapportFactComponent,
    EditrapportFactComponent,
    AddrapportFactComponent,
    LoginAdminComponent,
    FacteurComponent,
    AjouterFactureComponent,
    ForgatPasswordComponent,
    RegisterComponent,
  
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    HttpClientModule,
    ReactiveFormsModule,
     FullCalendarModule,
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
