import { TeacherService } from './../../srvices/teacher.service';
import { Component } from '@angular/core';
import {AlertController, IonicPage, NavController, NavParams, ToastController} from 'ionic-angular';
import {ParentService} from "../../srvices/parent.service";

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
  confirmNewPassword = '';
  newPassword: any;
  oldPassword = '';
  constructor(public navCtrl: NavController, public navParams: NavParams, private teacherService: TeacherService,
              private toastCtrl: ToastController,
              private alertCtrl: AlertController,
              private parentService: ParentService) {
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad TPasswordResetPage');
  }

  changePassword() {
    console.log('change');
    if (this.newPassword && this.newPassword.length <6) {
      this.showToast('Password must have 6 characters.');
      return;
    }
    if (this.confirmNewPassword !== this.newPassword) {
      this.showToast('Password did not match');
      return;
    } this.parentService.changePassword(this.oldPassword, this.newPassword)
      .subscribe( (data) => {
        let alert = this.alertCtrl.create({
          title: 'Success',
          message: 'Password has been changed successfully',
          buttons: ['OK']
        });
        alert.present();
        alert.onDidDismiss( (data) => {
          this.navCtrl.pop();
        })
      }, (error) => {

      });

  }

  showToast(msg) {
    let toast = this.toastCtrl.create({
      message: msg,
      duration: 3000,
      position: 'top'
    });
    toast.present();
  }

  onChange() {
    console.log('change');
  }
}
