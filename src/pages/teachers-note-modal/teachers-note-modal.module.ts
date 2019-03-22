import { NgModule } from '@angular/core';
import { IonicPageModule, ViewController, NavParams } from 'ionic-angular';
import { TeachersNoteModalPage } from './teachers-note-modal';

@NgModule({
  declarations: [
    // TeachersNoteModalPage,
  ],
  imports: [
    // IonicPageModule.forChild(TeachersNoteModalPage),
  ],
})

export class TeachersNoteModalPageModule {
  
  constructor(public viewCtrl: ViewController, params: NavParams) {}

  close() {
    this.viewCtrl.dismiss();
  }
}
