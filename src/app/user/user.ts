import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { userServices } from './user.services';

@Component({
  selector: 'app-user',
  standalone:true,
  imports: [CommonModule,FormsModule],
  templateUrl: './user.html',
  styleUrl: './user.css',
})
export class UserComponent implements OnInit{
   users:User[]=[];
   user:User={name:'',email:''};
  isEdit=false;

  constructor(private userService:userServices){}

  ngOnInit() {
    this.loadUsers();
  }

  loadUsers(){
    this.userService.getUsers().subscribe(res =>{
      this.users=res;
    });
  }

  saveUsers(){
    if(this.isEdit){
      this.userService.updateUser(this.user).subscribe(()=>{
        this.loadUsers();
        this.resetForm();
      });
    }else{
      this.userService.addUsers(this.user).subscribe(()=>{
        this.loadUsers();
        this.resetForm();
      });
    }
  }

  editUsers(u:User){
      this.user={ ...u };
      this.isEdit=true;
  }

  deleteUsers(id?:number){
    if(id){
      this.userService.deleteUser(id).subscribe(()=>{
        this.loadUsers();
      });
    }
  }

  resetForm(){
    this.user={name:'',email:''};
    this.isEdit=false;
  }
}
