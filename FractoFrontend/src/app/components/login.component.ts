import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from '../services/api.service';
@Component({template:`<h2>Login</h2><form (ngSubmit)="login()"><input [(ngModel)]="model.username" name="username" placeholder="username/email"><input [(ngModel)]="model.password" name="password" placeholder="password" type="password"><button type="submit">Login</button></form><pre>{{msg}}</pre>`})
export class LoginComponent { model:any={}; msg:any; constructor(private api:ApiService, private router:Router){} login(){ this.api.login(this.model).subscribe((r:any)=>{ localStorage.setItem('token', r.token); localStorage.setItem('user', JSON.stringify(r.user)); this.router.navigate(['/']); }, e=> this.msg = e.error || e); } }