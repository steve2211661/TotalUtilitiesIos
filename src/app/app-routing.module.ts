import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
    path: 'folder',
    loadChildren: () => import('./folder/folder.module').then( m => m.FolderPageModule)
  },
  {
    path: 'login',
    loadChildren: () => import('./login/login.module').then( m => m.LoginPageModule)
  },
  {
    path: 'credit',
    loadChildren: () => import('./credit/credit.module').then( m => m.CreditPageModule)
  },
  {
    path: 'select-region',
    loadChildren: () => import('./select-region/select-region.module').then( m => m.SelectRegionPageModule)
  },
  {
    path: 'last-token',
    loadChildren: () => import('./last-token/last-token.module').then( m => m.LastTokenPageModule)
  },
  {
    path: 'previouse-vends',
    loadChildren: () => import('./previouse-vends/previouse-vends.module').then( m => m.PreviouseVendsPageModule)
  },
  {
    path: 'incompatible-app-version',
    loadChildren: () => import('./incompatible-app-version/incompatible-app-version.module').then( m => m.IncompatibleAppVersionPageModule)
  }
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule {}
