import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, map, of, tap } from 'rxjs';

import { IToken, LoginForm } from '../models/interfaces';
import { User } from '../models/user-model';
import { TokenService } from './token.service';
import { environment } from '../../../environments/environment';

const API_URL = environment.servidor + '/auth';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly srvTokens = inject(TokenService);
  private readonly router = inject(Router);
  public userActualS = signal(this.userActual);
  public sesionActiva = signal(this.isLoggedIn());
  private timerExp?: ReturnType<typeof setTimeout>;

  constructor() {
    if (this.isLoggedIn()) {
      this.programarCierre();
    }
  }

  private programarCierre(): void {
    clearTimeout(this.timerExp);
    const ms = Math.max(this.srvTokens.tokenTimeToExp() * 1000 - 1000, 0);
    this.timerExp = setTimeout(() => {
      this.loggout();
    }, ms);
  }

  public login(datos: LoginForm) {
    return this.http.post<IToken>(`${API_URL}/login`, datos).pipe(
      tap((tokens) => {
        this.doLogin(tokens);
      }),
      map(() => true),
      catchError((error) => {
        return of(error.status);
      })
    );
  }

  public loggout(): void {
    if (this.srvTokens.token) {
      this.http.delete(`${API_URL}/logout/${this.userActual.id}`, {}).subscribe();
    }
    this.doLogOut();
  }

  public logout(): void {
    this.loggout();
  }

  public sesionVencida(): boolean {
    return Boolean(this.srvTokens.token && this.srvTokens.jwtTokenExp());
  }

  public doLogin(tokens: IToken): void {
    this.srvTokens.setTokens(tokens);
    this.userActualS.set(this.userActual);
    this.sesionActiva.set(true);
    this.programarCierre();
  }

  public doLogOut(): void {
    clearTimeout(this.timerExp);
    if (this.srvTokens.token) {
      this.srvTokens.removeTokens();
    }
    this.userActualS.set(new User());
    this.sesionActiva.set(false);
    this.router.navigate(['/login']);
  }

  public isLoggedIn(): boolean {
    return Boolean(this.srvTokens.token && !this.srvTokens.jwtTokenExp());
  }

  public get userActual(): User {
    if (!this.srvTokens.token) {
      return new User();
    }
    const tokenD = this.srvTokens.decodeToken();
    return new User({
      id: tokenD?.sub,
      email: tokenD?.email,
      rol_id: Number(tokenD?.rol_id ?? -1)
    });
  }

  public refreshSession() {
    if (this.isLoggedIn() && this.srvTokens.tokenTimeToExp() <= 20) {
      return this.http
        .patch<IToken>(`${API_URL}/refresh-session/${this.userActual.id}`, {
          tkRef: this.srvTokens.refreshToken
        })
        .pipe(
          tap((tokens) => {
            if (this.srvTokens.token) {
              this.doLogin(tokens);
            }
          }),
          map(() => true),
          catchError((error) => {
            return of(error.status);
          })
        );
    }
    return of(false);
  }
}
