import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { APIResponse } from '../models/interfaces/APIResponse.interface';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private http = inject(HttpClient);

  addUpdateProfile(user: FormData): Observable<any> {
    return this.http.post(`${environment.API_URL}/User`, user).pipe(
      map((response: APIResponse) => {
        return response;
      })
    );
  }

  getUserProfile() {
    return this.http.get(`${environment.API_URL}/User/profile`).pipe(
      map((response: APIResponse) => {
        return response;
      })
    );
  }
}
