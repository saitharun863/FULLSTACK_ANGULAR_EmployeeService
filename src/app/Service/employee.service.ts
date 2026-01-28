import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class EmployeeService {

  private ApiUrl = "http://localhost:5253";
  constructor(private objHttp: HttpClient) 
  { 

  }

  CreateAccount(data:any) : Observable<any>
  {
    return this.objHttp.post<any>(`${this.ApiUrl}/Create`,data);
  }

  Login(data:any) : Observable<any>
  {
    // GetByEmail
    return this.objHttp.post<any>(`${this.ApiUrl}/GetByEmail`,data);
  }
}
