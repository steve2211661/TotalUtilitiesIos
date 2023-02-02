import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { PreviouseVendsPageRoutingModule } from './previouse-vends-routing.module';
import { PreviouseVendsPage } from './previouse-vends.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    PreviouseVendsPageRoutingModule
  ],
  declarations: [PreviouseVendsPage]
})
export class PreviouseVendsPageModule {}
