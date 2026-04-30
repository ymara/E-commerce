import { ApplicationConfig, provideBrowserGlobalErrorListeners,provideZoneChangeDetection} from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideHttpClient, withInterceptors } from '@angular/common/http';


import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';


import { authInterceptor } from './core/interceptors/auth.interceptor';
import { cartReducer } from './store/cart/cart.reducer';
import { authReducer } from './store/auth/auth.reducer';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideClientHydration(withEventReplay()),
     provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideHttpClient(withInterceptors([authInterceptor])),
    provideAnimations(),
    provideStore({ cart: cartReducer, auth: authReducer }),
    provideEffects(),
    
  ]
};
