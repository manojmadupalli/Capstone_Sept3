import { Component, OnInit } from '@angular/core';
import { ApiService } from '../services/api.service';
@Component({template:`<h2>Admin - Users</h2><div *ngFor="let u of users">{{u.username}} ({{u.email}}) <button (click)="del(u.userId)">Delete</button></div>`})
export class AdminUsersComponent implements OnInit { users:any[]=[]; constructor(private api:ApiService){} ngOnInit(){ this.api.adminGetUsers().subscribe((r:any)=> this.users=r); } del(id:number){ this.api.adminDeleteUser(id).subscribe(()=> this.users = this.users.filter(u=> u.userId!==id)); } }