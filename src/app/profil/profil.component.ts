import { Component } from '@angular/core';
import { AddserviceComponent } from '../addservice/addservice.component';
import { ProfilService } from '../services/profil.service';

@Component({
  selector: 'app-profil',
  templateUrl: './profil.component.html',
  styleUrls: ['./profil.component.css']
})
export class ProfilComponent {
     admin:any
  constructor(private adminService:ProfilService){
  }
  ngOnInit():void{
        this.getAll()
}
  getAll() {
   this.adminService.getAll().subscribe(
    (res:any)=>{
      this.admin=res
      console.log(this.admin)
    }
  )
  }
}
