import { eLayoutType, RoutesService } from '@abp/ng.core';
import {
  EnvironmentProviders,
  inject,
  makeEnvironmentProviders,
  provideAppInitializer,
} from '@angular/core';
import { eLawCasesRouteNames } from '../enums/route-names';

export const LAW_CASES_ROUTE_PROVIDERS = [
  provideAppInitializer(() => {
    configureRoutes();
  }),
];

export function configureRoutes() {
  const routesService = inject(RoutesService);
  routesService.add([
    {
      path: '/law-cases',
      name: eLawCasesRouteNames.LawCases,
      iconClass: 'fas fa-book',
      layout: eLayoutType.application,
      order: 3
    },
  ]);

  routesService.add([
    {
      path: '/law-cases/lawyers',
      name: eLawCasesRouteNames.Lawyers,
      iconClass: 'fas fa-user-tie',
      layout: eLayoutType.application,
      parentName: eLawCasesRouteNames.LawCases,
      order: 1
    },
    {
      path: '/law-cases/cases',
      name: eLawCasesRouteNames.Cases,
      iconClass: 'fas fa-user-tie',
      layout: eLayoutType.application,
      parentName: eLawCasesRouteNames.LawCases,
      order: 2
    },
    {
      path: '/law-cases/hearings',
      name: eLawCasesRouteNames.Hearings,
      iconClass: 'fas fa-user-tie',
      layout: eLayoutType.application,
      parentName: eLawCasesRouteNames.LawCases,
      order: 3
    },
    
  ]);

}

const LAW_CASES_PROVIDERS: EnvironmentProviders[] = [...LAW_CASES_ROUTE_PROVIDERS];

export function provideLawCases() {
  return makeEnvironmentProviders(LAW_CASES_PROVIDERS);
}
