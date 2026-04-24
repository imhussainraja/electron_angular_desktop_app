import { Routes } from '@angular/router';
import { EcommerceComponent } from './pages/dashboard/ecommerce/ecommerce.component';
import { ProfileComponent } from './pages/profile/profile.component';
import { FormElementsComponent } from './pages/forms/form-elements/form-elements.component';
import { BasicTablesComponent } from './pages/tables/basic-tables/basic-tables.component';
import { BlankComponent } from './pages/blank/blank.component';
import { NotFoundComponent } from './pages/other-page/not-found/not-found.component';
import { AppLayoutComponent } from './shared/layout/app-layout/app-layout.component';
import { InvoicesComponent } from './pages/invoices/invoices.component';
import { LineChartComponent } from './pages/charts/line-chart/line-chart.component';
import { BarChartComponent } from './pages/charts/bar-chart/bar-chart.component';
import { AlertsComponent } from './pages/ui-elements/alerts/alerts.component';
import { AvatarElementComponent } from './pages/ui-elements/avatar-element/avatar-element.component';
import { BadgesComponent } from './pages/ui-elements/badges/badges.component';
import { ButtonsComponent } from './pages/ui-elements/buttons/buttons.component';
import { ImagesComponent } from './pages/ui-elements/images/images.component';
import { VideosComponent } from './pages/ui-elements/videos/videos.component';
import { SignInComponent } from './pages/auth-pages/sign-in/sign-in.component';
import { SignUpComponent } from './pages/auth-pages/sign-up/sign-up.component';
import { CalenderComponent } from './pages/calender/calender.component';
import { PatientListComponent } from './patient-list/patient-list.component';
import { CreateCaseComponent } from './create-case/create-case.component';

export const routes: Routes = [
  {
    path:'',
    component:AppLayoutComponent,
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
        path:'calendar',
        component:CreateCaseComponent,
        data: {
          reuse: true,
          tabLabel: 'Create Case',
        },
        title:'Nexus Pro Workspace - Create Case',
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
        path:'form-elements',
        component:FormElementsComponent,
        data: {
          reuse: true,
          tabLabel: 'Form Elements',
        },
        title:'Nexus Pro Workspace - Form Elements'
      },
      {
        path:'basic-tables',
        component:BasicTablesComponent,
        data: {
          reuse: true,
          tabLabel: 'Basic Tables',
        },
        title:'Nexus Pro Workspace - Basic Tables'
      },
      {
        path:'blank',
        component:BlankComponent,
        data: {
          tabManaged: false,
        },
        title:'Nexus Pro Workspace'
      },
      // support tickets
      {
        path:'invoice',
        component:InvoicesComponent,
        data: {
          reuse: true,
          tabLabel: 'Invoice',
        },
        title:'Nexus Pro Workspace - Invoice'
      },
      {
        path:'line-chart',
        component:LineChartComponent,
        data: {
          reuse: true,
          tabLabel: 'Line Chart',
        },
        title:'Nexus Pro Workspace - Line Chart'
      },
      {
        path:'bar-chart',
        component:BarChartComponent,
        data: {
          reuse: true,
          tabLabel: 'Bar Chart',
        },
        title:'Nexus Pro Workspace - Bar Chart'
      },
      {
        path:'alerts',
        component:AlertsComponent,
        data: {
          reuse: true,
          tabLabel: 'Alerts',
        },
        title:'Nexus Pro Workspace - Alerts'
      },
      {
        path:'avatars',
        component:AvatarElementComponent,
        data: {
          reuse: true,
          tabLabel: 'Avatars',
        },
        title:'Nexus Pro Workspace - Avatars'
      },
      {
        path:'badge',
        component:BadgesComponent,
        data: {
          reuse: true,
          tabLabel: 'Badge',
        },
        title:'Nexus Pro Workspace - Badge'
      },
      {
        path:'buttons',
        component:ButtonsComponent,
        data: {
          reuse: true,
          tabLabel: 'Buttons',
        },
        title:'Nexus Pro Workspace - Buttons'
      },
      {
        path:'images',
        component:ImagesComponent,
        data: {
          reuse: true,
          tabLabel: 'Images',
        },
        title:'Nexus Pro Workspace - Images'
      },
      {
        path:'videos',
        component:VideosComponent,
        data: {
          reuse: true,
          tabLabel: 'Videos',
        },
        title:'Nexus Pro Workspace - Videos'
      },
    ]
  },
  // auth pages
  {
    path:'signin',
    component:SignInComponent,
    title:'Nexus Pro Workspace - Sign In'
  },
  {
    path:'signup',
    component:SignUpComponent,
    title:'Nexus Pro Workspace - Sign Up'
  },
  // error pages
  {
    path:'**',
    component:NotFoundComponent,
    title:'Nexus Pro Workspace - Not Found'
  },
];
