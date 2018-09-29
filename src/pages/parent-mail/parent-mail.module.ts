import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
import {ParentMailPage} from "./parent-mail";

@NgModule({
  declarations: [
    ParentMailPage,
  ],
  imports: [
    IonicPageModule.forChild(ParentMailPage),
  ],
})
export class ParentMailPageModule {}
