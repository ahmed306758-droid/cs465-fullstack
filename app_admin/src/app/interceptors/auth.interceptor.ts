import { inject } from '@angular/core';
import { HttpInterceptorFn } from '@angular/common/http';
import { AuthenticationService } from '../services/authentication';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(AuthenticationService);
  const token = auth.getToken();

  const isTripApi =
    req.url === 'http://localhost:3000/api/trips' ||
    req.url.startsWith('http://localhost:3000/api/trips/');

  const isProtectedMethod =
    ['POST', 'PUT', 'DELETE'].includes(req.method);

  if (token && auth.isLoggedIn() &&
      isTripApi && isProtectedMethod) {
    req = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
  }

  return next(req);
};
