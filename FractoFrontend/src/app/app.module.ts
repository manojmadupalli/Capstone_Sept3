import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';
import { AppComponent } from './components/app.component';
import { LoginComponent } from './components/login.component';
import { RegisterComponent } from './components/register.component';
import { SearchComponent } from './components/search.component';
import { DoctorListComponent } from './components/doctor-list.component';
import { DoctorDetailComponent } from './components/doctor-detail.component';
import { MyAppointmentsComponent } from './components/my-appointments.component';
import { AdminUsersComponent } from './components/admin-users.component';
import { ApiService } from './services/api.service';
import { AuthInterceptor } from './services/auth.interceptor';

const routes: Routes = [
  { path: '', component: SearchComponent },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'doctor/:id', component: DoctorDetailComponent },
  { path: 'my-appointments/:userId', component: MyAppointmentsComponent },
  { path: 'admin/users', component: AdminUsersComponent }
];

@NgModule({
  declarations: [AppComponent, LoginComponent, RegisterComponent, SearchComponent, DoctorListComponent, DoctorDetailComponent, MyAppointmentsComponent, AdminUsersComponent],
  imports: [BrowserModule, HttpClientModule, FormsModule, RouterModule.forRoot(routes)],
  providers: [{ provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true }, ApiService],
  bootstrap: [AppComponent]
})
export class AppModule {}