import { HttpInterceptorFn, HttpRequest, HttpHandlerFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '../core/services/auth';
import { BehaviorSubject, catchError, filter, switchMap, take, throwError } from 'rxjs';

// Use a shared state for the refresh process to handle multiple simultaneous requests
let isRefreshing = false;
const refreshTokenSubject: BehaviorSubject<string | null> = new BehaviorSubject<string | null>(null);

export const jwtInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const accessToken = authService.getToken();

  // 1. Whitelsit: Skip auth logic for these endpoints
  if (req.url.includes('/auth/') || !accessToken) {
    return next(req);
  }

  // 2. PROACTIVE CHECK (The FAANG Secret Sauce)
  // If the token expires in < 30 seconds, don't even send the request. Refresh first.
  if (authService.isTokenExpired(accessToken)) {
    return handleTokenRefresh(req, next, authService);
  }

  // 3. Normal Flow: Add header and handle potential 401/403 as a safety net
  return next(addTokenHeader(req, accessToken)).pipe(
    catchError((error) => {
      if ((error.status === 401 || error.status === 403) && !req.url.includes('/auth/refresh')) {
        return handleTokenRefresh(req, next, authService);
      }
      return throwError(() => error);
    })
  );
};

/**
 * Handles the logic of queueing requests while a single refresh call is made.
 */
function handleTokenRefresh(req: HttpRequest<any>, next: HttpHandlerFn, authService: AuthService) {
  if (!isRefreshing) {
    isRefreshing = true;
    refreshTokenSubject.next(null);

    return authService.refreshToken().pipe(
      switchMap((tokenResponse) => {
        isRefreshing = false;
        refreshTokenSubject.next(tokenResponse.accessToken);
        return next(addTokenHeader(req, tokenResponse.accessToken));
      }),
      catchError((err) => {
        isRefreshing = false;
        authService.logout();
        return throwError(() => err);
      })
    );
  } else {
    // If a refresh is already in progress, wait for the new token
    return refreshTokenSubject.pipe(
      filter(token => token !== null),
      take(1),
      switchMap(token => next(addTokenHeader(req, token!)))
    );
  }
}

function addTokenHeader(request: HttpRequest<any>, token: string) {
  return request.clone({
    setHeaders: { Authorization: `Bearer ${token}` }
  });
}
