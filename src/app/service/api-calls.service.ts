import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Route, Router } from '@angular/router';
import { jwtDecode } from 'jwt-decode';


@Injectable({
  providedIn: 'root'
})
export class ApiCallsService {

  constructor(private httpClient:HttpClient,private router:Router) { }
    isLoggedIn(): boolean {
    return !!sessionStorage.getItem('token');
  }
 logout() {
    sessionStorage.removeItem('token');
    this.router.navigate(['/sign-in']);
  }
  
  getUserRole(): string | null {
    const token = sessionStorage.getItem('token');
    if (!token) return null;
    try {
      const decoded: any = jwtDecode(token);
      return decoded.role ||  null; 
    } catch (err) {
      console.error('Token decode failed', err);
      return null;
    }
  }
 
  postUser(signupData:any){
    return this.httpClient.post<any>('/api/signup',signupData);
  }
  getUser(){
   
   
    return this.httpClient.get<any>('/api/get-user-profile');
  
  }
  getClientOnly(){
   
    return this.httpClient.get<any>('/api/client-only');
  
  }
   getAdminOnly(){
   
    return this.httpClient.get<any>('/api/admin-only');
  
  }
   getToken(): string | null {
    return sessionStorage.getItem('token');
  }
   signIn(payload:any) {
    return this.httpClient.post<{ token: string }>('/api/signin', payload);
  }

  getRoles() {
    return this.httpClient.get<string[]>('/api/get-all-roles');
  }

 
}
