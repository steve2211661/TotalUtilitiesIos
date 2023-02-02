import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { PreviouseVendsPage } from './previouse-vends.page';

const routes: Routes = [
  {
    path: '',
    component: PreviouseVendsPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PreviouseVendsPageRoutingModule {}
