import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams, ViewController } from 'ionic-angular';

/**
 * Generated class for the TeachersNoteModalPage page.
 *
 * See https://ionicframework.com/docs/components/#navigation for more info on
 * Ionic pages and navigation.
 */

@IonicPage()
@Component({
  selector: 'page-teachers-note-modal',
  templateUrl: 'teachers-note-modal.html',
})
export class TeachersNoteModalPage {
  today: any;
  standardGrade: any;
  standardSection: any;
  sectionTime: any;
  diaryContent: any;

  constructor(public navCtrl: NavController, public navParams: NavParams, public viewCtrl: ViewController ) {
    this.today = Date.now();
    this.standardGrade = navParams.get('standardGrade');
    this.standardSection = navParams.get('standardSection');
    this.sectionTime = navParams.get('sectionTime');
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad TeachersNoteModalPage');
  }

  close() {
    console.log('close');
    this.viewCtrl.dismiss();
  }
}
