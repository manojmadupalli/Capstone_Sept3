import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
@Injectable({providedIn:'root'})
export class ApiService {
  base = 'https://localhost:5001/api';
  constructor(private http: HttpClient) {}
  register(p:any){ return this.http.post(`${this.base}/auth/register`, p); }
  login(p:any){ return this.http.post(`${this.base}/auth/login`, p); }
  getSpecializations(){ return this.http.get(`${this.base}/doctor/specializations`); }
  searchDoctors(params:any){ return this.http.get(`${this.base}/doctor/search`, { params }); }
  getTimeSlots(doctorId:number, date:string){ return this.http.get(`${this.base}/appointment/timeslots/${doctorId}/${date}`); }
  bookAppointment(p:any){ return this.http.post(`${this.base}/appointment/book`, p); }
  myAppointments(userId:number){ return this.http.get(`${this.base}/appointment/my/${userId}`); }
  cancelAppointment(id:number){ return this.http.post(`${this.base}/appointment/cancel/${id}`, {}); }
  adminGetUsers(){ return this.http.get(`${this.base}/admin/users`); }
  adminDeleteUser(id:number){ return this.http.delete(`${this.base}/admin/users/${id}`); }
}