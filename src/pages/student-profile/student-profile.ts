import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams } from 'ionic-angular';

/**
 * Generated class for the StudentProfilePage page.
 *
 * See https://ionicframework.com/docs/components/#navigation for more info on
 * Ionic pages and navigation.
 */

@IonicPage()
@Component({
  selector: 'page-student-profile',
  templateUrl: 'student-profile.html',
})
export class StudentProfilePage {
  studentId: number;
  constructor(public navCtrl: NavController, public navParams: NavParams) {
    this.studentId = this.navParams.get('studentId');
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad StudentProfilePage studentID is -',this.studentId);
  }

}
