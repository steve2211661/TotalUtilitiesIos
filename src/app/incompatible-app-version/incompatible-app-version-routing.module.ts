import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { IncompatibleAppVersionPage } from './incompatible-app-version.page';

const routes: Routes = [
  {
    path: '',
    component: IncompatibleAppVersionPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class IncompatibleAppVersionPageRoutingModule {}
