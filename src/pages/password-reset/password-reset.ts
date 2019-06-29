import { TeacherService } from './../../srvices/teacher.service';
import {Component, ViewChild} from '@angular/core';
import {AlertController, IonicPage, MenuController, NavController, NavParams, ToastController} from 'ionic-angular';
import {ParentService} from "../../srvices/parent.service";
import {RequestOtpPage} from "../request-otp/request-otp";
import {DataService} from "../../srvices/data.service";
import {TeachersAddEventPage} from "../teacher-add-event/teachers-add-event";
import * as moment from "../t-calandar/t-calendar";
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {CommonService} from "../../srvices/common.service";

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
  error;

  timer;
  secondsDisplay;
  showSpinner = false;
  isOtpSent;
  otpForm: FormGroup;
  private otps = new Array<string>(4);
  @ViewChild('otp1') otp1;
  @ViewChild('otp2') otp2;
  @ViewChild('otp3') otp3;
  @ViewChild('otp4') otp4;
  mobileNo;
  constructor(public navCtrl: NavController, public navParams: NavParams, private teacherService: TeacherService,
              private toastCtrl: ToastController,
              private alertCtrl: AlertController,
              private ds: DataService,
              private commonService: CommonService,
              public formBuilder:FormBuilder,
              private menuCtrl: MenuController,
              private parentService: ParentService) {
    this.user = this.ds.getUser();
    this.otpForm = this.formBuilder.group({
      first: ['', Validators.required],
      second: ['', Validators.required],
      third: ['', Validators.required],
      fourth: ['', Validators.required]
    });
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
        this.mobileNo = data;
        this.showSpinner = true;
        this.isOtpSent = true;
        this.otpForm = this.formBuilder.group({
          first: ['', Validators.required],
          second: ['', Validators.required],
          third: ['', Validators.required],
          fourth: ['', Validators.required]
        });
        this.startTimer();
        setTimeout(() => {
          this.selectFirstBox();
        }, 0);

        // this.getMonthsData(this.lastYear, this.lastMonth,  moment(this.currentDate).format('YYYY-MM-DD'));
      }// this.blogList.push(data);
    });
  }

  setPassword() {
    let toast = 0;
    this.otps.filter((data) => {
      if ((data == undefined || data == '') && (toast == 0)) {
        this.ds.presentToast('Please enter 4 digit otp');
        toast = 1;
        return
      }
    });
    if (toast == 1) {
      return
    }
    this.isClicked = true;
    let otp = '' + this.otps.join('');
    this.parentService.changePasswordWithOtp(this.newPassword, otp)
      .subscribe( (data) => {
        this.isClicked = false;
        this.showSuccessAlert('New password has been set successfully.');
      }, (error) => {
        this.isClicked = false;
      });
  }

  changePassword() {
    console.log('change');
    if (!this.commonService.checkPasswordRegex(this.newPassword)) {
      this.showToast('Password must be at least 8 characters, no more than 15 characters,' +
        ' and must include at least one upper case letter, one lower case letter, and one numeric digit and' +
        ' a special character (@, #, $, %, &. etc..)');
      return;
    }
    if (this.confirmNewPassword !== this.newPassword) {
      this.showToast('Password did not match');
      return;
    }
    if (this.ifForgotChecked) {
      this.setPassword();
      return;
    }
    this.isClicked = true;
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

  changeInInput(event, id) {
    this.error = null;
    console.log(id);
    if (this.otpForm.valid) {
      console.log('valid form');
      // this.buttonClass = 'proceed-button1';
      // this.disableProceedButton = false;
    } else {
      // this.buttonClass = 'proceed-button-inactive';
      console.log('in-valid form');
      // this.disableProceedButton = true;
    }

    let value = this.otps[id - 1];
    let earlierValue = '';
    if (id != 1) {
      earlierValue = this.otps[id - 1];
    }

    let prev = null;
    let self = null;
    let next = null;


    if (id == 1) {
      prev = null;
      self = this.otp1;
      next = this.otp2;
    }
    if (id == 2) {
      prev = this.otp1;
      self = this.otp2;
      next = this.otp3;
    }
    if (id == 3) {
      prev = this.otp2;
      self = this.otp3;
      next = this.otp4;
    }
    if (id == 4) {
      prev = this.otp3;
      self = this.otp4;
      next = null;
    }
    if((parseInt(value) > -1) && (parseInt(value) < 10)){
      if (next != null) {
        next.setFocus();
      }
    } else if(value == ''){
      console.log(525);
      if (prev != null) {
        prev.setFocus();
      }
    }

  }
  resend_otp() {
    this.startTimer();
    this.requestOTP();
    this.showSpinner = true;
  }
  startTimer(): void {
    let time =  1;
    let seconds;
    this.timer = setInterval(() => {
      seconds = Math.floor(time % 60);

      this.secondsDisplay = seconds < 10 ? '0' + seconds : seconds;

      if (time === 60) {
        clearInterval(this.timer);
        this.showSpinner = false;
        this.secondsDisplay= null;
      } else {
        ++time;
      }
    }, 1000);

  }

  requestOTP() {
    this.isClicked = true;
    this.ds.getOTPForParent(this.mobileNo, this.forgotPassword, this.user['userName']
    ).subscribe((data) => {
      this.isOtpSent = true;
      this.isClicked = false;
      setTimeout( () => {
        this.selectFirstBox()
      }, 0);
    }, (error) => {
      this.isClicked = false;
    });
  }

  selectFirstBox() {
    this.otp1.setFocus();
  }

}
