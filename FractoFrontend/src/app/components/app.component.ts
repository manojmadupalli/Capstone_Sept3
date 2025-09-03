import { Component } from '@angular/core';
@Component({selector:'app-root', template:`<h1>Fracto</h1><nav><a routerLink="/">Search</a> | <a routerLink="/login">Login</a> | <a routerLink="/register">Register</a></nav><router-outlet></router-outlet>`})
export class AppComponent {}