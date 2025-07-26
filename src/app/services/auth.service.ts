import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { BehaviorSubject, map, Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Login, Register } from '../models/classes/auth-form';
import { APIResponse } from '../models/interfaces/APIResponse.interface';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private isLoggedInSubject = new BehaviorSubject<boolean>(this.isLoggedIn());

  isLoggedIn$ = this.isLoggedInSubject.asObservable();

  http = inject(HttpClient);
  router = inject(Router);
  private toastrService: ToastrService = inject(ToastrService);

  login(credentials: Login): Observable<any> {
    return this.http.post(`${environment.API_URL}/Auth/login`, credentials).pipe(
      map((response: APIResponse) => {
        this.setTokens(response.data.accessToken, response.data.refreshToken);
        this.isLoggedInSubject.next(true);
        return response;
      })
    );
  }

  register(credentials: Register): Observable<any> {
    const formData = new FormData();
    formData.append('firstName', credentials.firstName);
    formData.append('lastName', credentials.lastName);
    formData.append('userName', credentials.userName);
    formData.append('email', credentials.email);
    formData.append('password', credentials.password);

    return this.http.post(`${environment.API_URL}/Auth/register`, formData).pipe(
      map((response: APIResponse) => {
        return response;
      })
    );
  }

  logout(): void {
    const refreshToken = localStorage.getItem(environment.REFRESH_KEY);

    if (refreshToken) {
      this.http
        .post(`${environment.API_URL}/Auth/revoke-refresh-token`, { refreshToken })
        .subscribe((res: APIResponse) => {
          this.isLoggedInSubject.next(false);
          this.clearTokens();
          this.router.navigate(['/signin']);
        });
    }
    else {
      this.isLoggedInSubject.next(false);
      this.clearTokens();
      this.router.navigate(['/signin']);
    }

    this.toastrService.success('Logout Successfully', 'Success', { timeOut: 500 });
  }

  refreshAccessToken(): Observable<any> {
    const refreshToken = localStorage.getItem(environment.REFRESH_KEY);
    const accessToken = localStorage.getItem(environment.ACCESS_KEY);

    if (!refreshToken || !accessToken) {
      this.clearTokens();
      return new Observable();
    }

    return this.http
      .post(`${environment.API_URL}/Auth/refresh-token`, { accessToken, refreshToken })
      .pipe(
        map((response: APIResponse) => {
          this.setTokens(response.data.accessToken, response.data.refreshToken);
          return response;
        })
      );
  }

  setTokens(accessToken: string, refreshToken: string): void {
    localStorage.setItem(environment.ACCESS_KEY, accessToken);
    localStorage.setItem(environment.REFRESH_KEY, refreshToken);
  }

  clearTokens(): void {
    localStorage.removeItem(environment.ACCESS_KEY);
    localStorage.removeItem(environment.REFRESH_KEY);
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem(environment.ACCESS_KEY);
  }

  getAccessToken(): string | null {
    return localStorage.getItem(environment.ACCESS_KEY);
  }
}
