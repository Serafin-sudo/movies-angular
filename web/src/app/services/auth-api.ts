import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthApi {
    private readonly API_URL = 'http://localhost:8000/api/v1/dj-rest-auth';
    private http = inject(HttpClient);

    login(username: string, password: string): Observable<{ key: string }> {
        return this.http
            .post<{ key: string }>(`${this.API_URL}/login/`, { username, password })
            .pipe(tap(res => localStorage.setItem('token', res.key)));
    }

    logout(): void {
        localStorage.removeItem('token');
    }
}