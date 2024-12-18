import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { IncompatibleAppVersionPageRoutingModule } from './incompatible-app-version-routing.module';

import { IncompatibleAppVersionPage } from './incompatible-app-version.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    IncompatibleAppVersionPageRoutingModule
  ],
  declarations: [IncompatibleAppVersionPage]
})
export class IncompatibleAppVersionPageModule {}
