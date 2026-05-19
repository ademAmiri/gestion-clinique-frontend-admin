import { Component } from '@angular/core';
import { ProfilService } from '../services/profil.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent {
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
