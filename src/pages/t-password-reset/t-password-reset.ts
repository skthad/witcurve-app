import { TeacherService } from './../../srvices/teacher.service';
import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams } from 'ionic-angular';

/**
 * Generated class for the TPasswordResetPage page.
 *
 * See https://ionicframework.com/docs/components/#navigation for more info on
 * Ionic pages and navigation.
 */

@IonicPage()
@Component({
  selector: 'page-t-password-reset',
  templateUrl: 't-password-reset.html',
})
export class TPasswordResetPage {
  confirmNewPassword: any;
  newPassword: any;
  oldPassword: any;
  constructor(public navCtrl: NavController, public navParams: NavParams, private teacherService: TeacherService) {
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad TPasswordResetPage');
  }

  changePassword() {
    console.log('change');
  }

  onChange() {
    console.log('change');
  }
}
