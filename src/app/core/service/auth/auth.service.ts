import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { RegisterRequest } from '../../models/register-request';
import { LoginRequest } from '../../models/login-request';
import { LoginResponse } from '../../models/login-response';
import { user } from '../../models/user-model';

@Injectable({
  providedIn: 'root',
})
export class AuthService {

private http=inject(HttpClient);
private apiUrl='http://localhost:8081/auth'

register(registerReuest :RegisterRequest){
return this.http.post(
   `${this.apiUrl}/register`,
      registerReuest
);

}

login(loginRequest:LoginRequest){
  return this.http.post<LoginResponse>(
    `${this.apiUrl}/login`,loginRequest
  );
}
saveToken(token:string):void{
  localStorage.setItem('token',token)

}

getToken():string|null{
   return localStorage.getItem('token');
}
saveUser(user:user):void{
  localStorage.setItem('user',JSON.stringify(user))

}
getUser():user|null {
  const storedUser=localStorage.getItem('user')
  if(storedUser)
    return JSON.parse(storedUser) as user
  return null
}
logout():void{
  localStorage.removeItem('token')
  localStorage.removeItem('user')
}

isAuthenticated():boolean{
  return !!this.getToken()
}

}
