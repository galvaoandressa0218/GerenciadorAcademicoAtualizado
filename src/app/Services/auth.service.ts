import { Injectable, inject, PLATFORM_ID, Inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, tap, BehaviorSubject, of, throwError, catchError } from 'rxjs';
import { environment } from './../environment';

interface LoginRequest {
  usuario: string;
  senha: string;
}

// CORREÇÃO: A interface AuthResponse SÓ espera o 'role',
// que é a única coisa que o AuthController (backend) envia.
export interface AuthResponse {
  role: 'ROLE_ADMINISTRADOR' | 'ROLE_PROFESSOR';
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly apiUrl = `${environment.apiUrl}/api/auth`;

  private http = inject(HttpClient);
  private router = inject(Router);

  private userRoleSubject = new BehaviorSubject<'ROLE_ADMINISTRADOR' | 'ROLE_PROFESSOR' | null>(null);
  public userRole$ = this.userRoleSubject.asObservable();

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    if (isPlatformBrowser(this.platformId)) {
      const storedRole = localStorage.getItem('user_role') as 'ROLE_ADMINISTRADOR' | 'ROLE_PROFESSOR';
      if (storedRole) {
        this.userRoleSubject.next(storedRole);
      }
    }
  }

  login(credentials: LoginRequest): Observable<AuthResponse> {
    const basicAuthHeader = 'Basic ' + btoa(credentials.usuario + ':' + credentials.senha);
    const headers = new HttpHeaders({ Authorization: basicAuthHeader });

    // O <AuthResponse> agora está correto
    return this.http.get<AuthResponse>(`${this.apiUrl}/validate`, { headers }).pipe(
      tap(response => {
        // 'response' agora é { role: "..." }
        if (isPlatformBrowser(this.platformId)) {
          localStorage.setItem('auth_token', basicAuthHeader); // O token é o header
          localStorage.setItem('user_role', response.role); // O role vem da resposta
        }
        this.userRoleSubject.next(response.role);
      }),
      catchError(error => {
        console.error("Login failed in AuthService", error);
   
        if (error.status === 0) {
            return throwError(() => new Error('Erro de rede ou CORS. O servidor está acessível?'));
        }
        
        return throwError(() => new Error('Usuário ou senha inválidos'));
      })
    );
  }

  logout(): void {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem('auth_token');
      localStorage.removeItem('user_role');
    }
    this.userRoleSubject.next(null);
    this.router.navigate(['/login']);
  }

  // A lógica 'isAdmin' agora vai funcionar
  public get isAdmin(): boolean {
    return this.userRoleSubject.value === 'ROLE_ADMINISTRADOR';
  }

  public get isProfessor(): boolean {
    return this.userRoleSubject.value === 'ROLE_PROFESSOR';
  }

  public get isAuthenticated(): boolean {
    if (isPlatformBrowser(this.platformId)) {
      return !!localStorage.getItem('auth_token');
    }
    return false;
  }
  
  forgotPassword(email: string): Observable<void> {
    if (email && email.includes('@')) {
      return of(undefined);
    } else {
      return throwError(() => new Error('Email inválido'));
    }
  }
}