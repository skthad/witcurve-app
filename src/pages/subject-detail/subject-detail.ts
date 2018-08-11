import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams } from 'ionic-angular';

/**
 * Generated class for the SubjectDetailPage page.
 *
 * See https://ionicframework.com/docs/components/#navigation for more info on
 * Ionic pages and navigation.
 */

@IonicPage()
@Component({
  selector: 'page-subject-detail',
  templateUrl: 'subject-detail.html',
})
export class SubjectDetailPage {
  subjectName;

  constructor(public navCtrl: NavController, public navParams: NavParams) {
    this.subjectName = this.navParams.get('name' );
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad SubjectDetailPage');
  }

}
