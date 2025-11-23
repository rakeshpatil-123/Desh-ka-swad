  import { HttpErrorResponse, HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from '@angular/common/http';
  import { inject, Injectable } from '@angular/core';
  import { Router } from '@angular/router';
  import { ToastrService } from 'ngx-toastr';
  import { catchError, Observable, switchMap } from 'rxjs';
  import { APIResponse } from '../models/interfaces/APIResponse.interface';
  import { AuthService } from '../services/auth.service';

  @Injectable()
  export class AuthInterceptor implements HttpInterceptor {
    private authService: AuthService = inject(AuthService);
    private toastrService: ToastrService = inject(ToastrService);
    private router: Router = inject(Router);

    intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
      const token = this.authService.getAccessToken();
      let clonedRequest = req;
      if (token) {
        clonedRequest = req.clone({
          setHeaders: {
            Authorization: `Bearer ${token}`,
          },
        });
      }

      return next.handle(clonedRequest).pipe(
        catchError((error: HttpErrorResponse) => {
          if (error.status === 401) {
            return this.authService.refreshAccessToken().pipe(
              switchMap((response: APIResponse) => {
                this.authService.setTokens(response.data.accessToken, response.data.refreshToken);
                const newRequest = req.clone({
                  setHeaders: {
                    Authorization: `Bearer ${response.data.accessToken}`,
                  },
                });
                return next.handle(newRequest);
              }),
              catchError(() => {
                this.authService.clearTokens();
                this.router.navigate(['/signin']);
                this.toastrService.error('Unauthorized Access', 'Error');
                return [];
              })
            );
          }
          else if (error.status === 400) {
            this.toastrService.error(error.error.message, 'Error');
          }
          else {
            this.toastrService.warning(error.statusText + ' Maybe Server is Down', 'Warning');
          }
          return [];
        })
      );
    }
  }
