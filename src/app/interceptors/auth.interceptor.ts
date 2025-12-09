import { HttpInterceptorFn, HttpRequest, HttpHandlerFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req: HttpRequest<unknown>, next: HttpHandlerFn) => {
  // Get the JsessionID from localStorage (or sessionStorage)
  const jsessionId = localStorage.getItem('jsessionId');

  if (jsessionId) {
    // Clone the request and add the JSESSIONID cookie
    const clonedReq = req.clone({
      withCredentials: true, // Important for cookies
      headers: req.headers.set('Cookie', `JSESSIONID=${jsessionId}`)
    });

    return next(clonedReq);
  }

  return next(req);
};
