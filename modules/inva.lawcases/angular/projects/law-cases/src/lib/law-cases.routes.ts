import { authGuard, RouterOutletComponent } from '@abp/ng.core';
import { Routes } from '@angular/router';

export const LAW_CASES_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./components/law-cases.component').then(c => c.LawCasesComponent),
    canActivate: [authGuard]
  },
  {
    path: 'lawyers',
    loadComponent: () =>
      import('./components/lawyers/list-lawyers/list-lawyers').then(c => c.ListLawyers),
    canActivate: [authGuard]
  },
  {
    path: 'cases',
    loadComponent: () =>
      import('./components/cases/list-cases/list-cases').then(c => c.ListCases),
    canActivate: [authGuard]
  },
  {
    path: 'hearings',
    loadComponent: () =>
      import('./components/hearings/list-hearing/list-hearing').then(c => c.ListHearing),
    canActivate: [authGuard]
  }
];
