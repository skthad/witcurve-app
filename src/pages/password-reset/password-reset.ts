import { TeacherService } from './../../srvices/teacher.service';
import { Component } from '@angular/core';
import {AlertController, IonicPage, MenuController, NavController, NavParams, ToastController} from 'ionic-angular';
import {ParentService} from "../../srvices/parent.service";
import {RequestOtpPage} from "../request-otp/request-otp";
import {DataService} from "../../srvices/data.service";
import {TeachersAddEventPage} from "../teacher-add-event/teachers-add-event";
import * as moment from "../t-calandar/t-calendar";

/**
 * Generated class for the TPasswordResetPage page.
 *
 * See https://ionicframework.com/docs/components/#navigation for more info on
 * Ionic pages and navigation.
 */

@IonicPage()
@Component({
  selector: 'page-password-reset',
  templateUrl: 'password-reset.html',
})
export class PasswordResetPage {
  confirmNewPassword = '';
  newPassword: any;
  oldPassword = '';
  ifForgotChecked;
  user;
  isClicked;
  otp;
  constructor(public navCtrl: NavController, public navParams: NavParams, private teacherService: TeacherService,
              private toastCtrl: ToastController,
              private alertCtrl: AlertController,
              private ds: DataService,
              private menuCtrl: MenuController,
              private parentService: ParentService) {
    this.user = this.ds.getUser();
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad TPasswordResetPage');
  }

  ionViewWillEnter() {
    if (this.ds.getLoginType() == 'Parent') {
      this.menuCtrl.enable(true, 'parentMenu');
    } else {
      this.menuCtrl.enable(true, 'teacherMenu');
    }
  }

  forgotPassword() {
    this.menuCtrl.enable(false, 'parentMenu');
    this.menuCtrl.enable(false, 'teacherMenu');
    new Promise((resolve, reject) => {
      this.navCtrl.push(RequestOtpPage, {
        resolve: resolve,
        loginType: this.ds.getLoginType(),
        forgotPassword: true
      });
    }).then( data => {
      if(data) {
        this.ifForgotChecked = true;
        this.otp = data;
        // this.getMonthsData(this.lastYear, this.lastMonth,  moment(this.currentDate).format('YYYY-MM-DD'));
      }// this.blogList.push(data);
    });
  }

  setPassword() {
    this.parentService.changePasswordWithOtp(this.newPassword, this.otp)
      .subscribe( (data) => {
        this.isClicked = false;
        this.showSuccessAlert('New password has been set successfully.');
      }, (error) => {
        this.isClicked = false;
      });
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
    }
    this.isClicked = true;
    if (this.ifForgotChecked) {
      this.setPassword();
      return;
    }
    this.parentService.changePassword(this.oldPassword, this.newPassword)
      .subscribe( (data) => {
        this.isClicked = false;
        this.showSuccessAlert('Password has been changed successfully.');
      }, (error) => {
        this.isClicked = false;
      });

  }

  showSuccessAlert(message) {
    let alert = this.alertCtrl.create({
      title: 'Success',
      message: message,
      buttons: ['OK']
    });
    alert.present();
    alert.onDidDismiss( (data) => {
      this.navCtrl.pop();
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
