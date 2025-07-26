import { inject, Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { jwtDecode } from 'jwt-decode';
import { catchError, Observable, switchMap } from 'rxjs';
import { APIResponse } from '../models/interfaces/APIResponse.interface';
import { AuthService } from '../services/auth.service';

@Injectable({
  providedIn: 'root',
})
export class AuthGuard implements CanActivate {
  private router: Router = inject(Router);
  private authService: AuthService = inject(AuthService);

  canActivate(): Observable<boolean> {
    const token = this.authService.getAccessToken();
    if (token) {
      const decoded: any = jwtDecode(token);
      if (decoded.exp > Date.now() / 1000) {
        return new Observable<boolean>((observer) => {
          observer.next(true);
          observer.complete();
        });
      }
      else {
        return this.authService.refreshAccessToken().pipe(
          switchMap((response: APIResponse) => {
            if (response.status === 200) {
              this.authService.setTokens(response.data.accessToken, response.data.refreshToken)
              return new Observable<boolean>((observer) => {
                observer.next(true);
                observer.complete();
              });
            }
            else {
              this.router.navigate(['/signin']);
              return new Observable<boolean>((observer) => {
                observer.next(false);
                observer.complete();
              });
            }
          }),
          catchError(() => {
            this.router.navigate(['/signin']);
            return new Observable<boolean>((observer) => {
              observer.next(false);
              observer.complete();
            });
          })
        );
      }
    }

    this.router.navigate(['/signin']);
    return new Observable<boolean>((observer) => {
      observer.next(false);
      observer.complete();
    });
  }
}
