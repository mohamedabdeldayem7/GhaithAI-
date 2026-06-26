import {
  HttpInterceptorFn
}
from '@angular/common/http';

export const authInterceptor:
HttpInterceptorFn =
(req,next)=>{

  const token =
    localStorage.getItem(
      'token'
    );

  let headers: { [header: string]: string } = {
    'ngrok-skip-browser-warning': 'any'
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  req = req.clone({
    setHeaders: headers
  });

  return next(req);
};