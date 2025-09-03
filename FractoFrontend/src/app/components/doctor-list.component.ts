import { Component, Input } from '@angular/core';
@Component({selector:'app-doctor-list', template:`<div *ngFor="let d of doctors"><h3><a [routerLink]="['/doctor', d.doctorId]">{{d.name}}</a></h3><div>City: {{d.city}} | Rating: {{d.rating}}</div></div>`})
export class DoctorListComponent { @Input() doctors:any[]=[]; }