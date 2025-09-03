import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from '../services/api.service';
@Component({template:`<h2>Register</h2><form (ngSubmit)="register()"><input [(ngModel)]="model.username" name="username" placeholder="username"><input [(ngModel)]="model.email" name="email" placeholder="email"><input [(ngModel)]="model.password" name="password" placeholder="password" type="password"><button type="submit">Register</button></form><pre>{{msg}}</pre>`})
export class RegisterComponent { model:any={}; msg:any; constructor(private api:ApiService, private router:Router){} register(){ this.api.register(this.model).subscribe(r=> this.router.navigate(['/login']), e=> this.msg=e.error||e); } }