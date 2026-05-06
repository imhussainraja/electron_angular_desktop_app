import { Routes } from '@angular/router';
import { ProfileComponent } from './pages/profile/profile.component';
import { BlankComponent } from './pages/blank/blank.component';
import { NotFoundComponent } from './pages/other-page/not-found/not-found.component';
import { AppLayoutComponent } from './shared/layout/app-layout/app-layout.component';
import { SignInComponent } from './pages/auth-pages/sign-in/sign-in.component';
import { PatientListComponent } from './patient-list/patient-list.component';
import { CreateCaseComponent } from './create-case/create-case.component';
import { TestHistoryComponent } from './test-history/test-history.component';
import { authChildGuard, authGuard } from './shared/services/auth.guard';

export const routes: Routes = [
  // auth pages
  {
    path:'signin',
    component:SignInComponent,
    title:'Nexus Pro Workspace - Sign In'
  },
  {
    path:'',
    component:AppLayoutComponent,
    canActivate: [authGuard],
    canActivateChild: [authChildGuard],
    children:[
      {
        path: '',
        component: PatientListComponent,
        pathMatch: 'full',
        data: {
          reuse: true,
          tabLabel: 'Patient List',
        },
        title:
          'Nexus Pro Workspace',
      },
      {
        path:'test-history',
        component:TestHistoryComponent,
        data: {
          reuse: true,
          tabLabel: 'Test History',
        },
        title:'Nexus Pro Workspace - Test History',
      },
      {
        path:'profile',
        component:ProfileComponent,
        data: {
          reuse: true,
          tabLabel: 'Profile',
        },
        title:'Nexus Pro Workspace - Profile',
      },
      {
        path: 'blank',
        component: BlankComponent,
        data: {
          tabManaged: false,
        },
        title: 'Nexus Pro Workspace',
      }
    ]
  },
  // error pages
  {
    path:'**',
    component:NotFoundComponent,
    title:'Nexus Pro Workspace - Not Found'
  },
];
