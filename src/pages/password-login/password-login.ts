import {Component, ViewChild} from '@angular/core';
import {IonicPage, LoadingController, NavController, NavParams, Platform} from 'ionic-angular';
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {SetPasswordPage} from "../set-password/set-password";
import {DataService} from "../../srvices/data.service";
import {Storage} from "@ionic/storage";
import {ParentService} from "../../srvices/parent.service";
import {RequestOtpPage} from "../request-otp/request-otp";
import {TabsPage} from "../tabs/tabs";
import {TabsTeacherPage} from "../tabs-teachers/tabs-teacher";
import {SchoolMailService} from "../../srvices/school-mail.service";
import {FeedbackFormPage} from "../feedback-form/feedback-form";
import {EventService} from "../../srvices/event.service";

/**
 * Generated class for the RequestOtpPage page.
 *
 * See https://ionicframework.com/docs/components/#navigation for more info on
 * Ionic pages and navigation.
 */

@IonicPage()
@Component({
  selector: 'page-password-login',
  templateUrl: 'password-login.html',
})
export class PasswordLoginPage {
  isOtpSent: Boolean = false;
  mobileNos = [];
  mobileNo;
  timer;
  secondsDisplay;
  showSpinner = false;
  user;
  forgot;
  error;
  loader;
  disableProceedButton = true;
  isClicked: boolean= false;
  private otps = new Array<string>(4);
  @ViewChild('otp1') otp1;
  @ViewChild('otp2') otp2;
  @ViewChild('otp3') otp3;
  @ViewChild('otp4') otp4;
  password = '';
  otpForm: FormGroup;
  loginType: any;
  showPassword = false;
  addingUser;
  constructor(public navCtrl: NavController,
              private storage: Storage,
              public navParams: NavParams,
              public formBuilder:FormBuilder,
              private platform: Platform,
              private eventService: EventService,
              private parentService: ParentService,
              private schoolMailService: SchoolMailService,
              public loadingCtrl: LoadingController, public ds: DataService) {
    this.otpForm = this.formBuilder.group({
      first: ['', Validators.required],
      second: ['', Validators.required],
      third: ['', Validators.required],
      fourth: ['', Validators.required]
    });
    if (navParams.get('addingUser')) {
      this.addingUser = this.navParams.get('addingUser');
    }
    this.isOtpSent = false;
    this.secondsDisplay = null;
    this.showSpinner = false;
    this.loginType = this.navParams.get('loginType');
  }

  ionViewWillEnter() {
   this.populateUserAndPhone();
  }

  populateUserAndPhone() {
    if (this.loginType === 'Parent') {
      let user = this.ds.getLoggingUser();
      this.mobileNos.push(user['mobileNumbers']);
    } else  {
      let user = this.ds.getLoggingUser();
      if (user['primaryPhone']) {
        this.mobileNos.push(user['primaryPhone']);
      }
      if (user['secondaryPhone']) {
        this.mobileNos.push(user['secondaryPhone']);
      }
    }
    // this.mobileNos.push("8789358470");
}


  ionViewDidLoad() {
    console.log('ionViewDidLoad RequestOtpPage');
  }

  nextClick() {
    if (this.password && this.password.length > 0) {
      if (!this.isClicked) {
        this.error = null;
        this.verifyPassword();
      }
    } else if (this.password.length < 1) {
      this.error = 'Please enter password';
    }
  }

  verifyPassword() {
    this.isClicked = true;
    this.ds.validateWithPassword(this.password).subscribe((data) => {
      this.isClicked = false;
      this.storage.set('my_token', data['id_token']).then( () => {
        this.addPushToken();
        if (this.loginType === 'Parent') {
            this.setStandardAndRollNumber();
          this.navCtrl.setRoot(TabsPage);
        } else {
            this.setUserContextForTeacher();
          this.navCtrl.setRoot(TabsTeacherPage);

        }
      });
      this.isClicked= false;


    }, (error) => {
      this.isClicked = false;
      if (error.status === 401) {
        this.ds.presentToast('Wrong Password Entered');
      }
      // this.ds.presentToast('Wrong credentials');
    });
  }

  addPushToken() {
    if (!this.platform.is('cordova')) {
      return
    }
    this.eventService.postToken(this.ds.getLoggingUser()['userId'])
      .subscribe( (data) => {
      }, (error) => {
      });
  }

  getLoader() {
    return this.loadingCtrl.create({content: 'Loading, please wait..'});
  }

  setUserContextForTeacher() {
    this.schoolMailService.getUserContext()
      .subscribe( (data) => {
        this.ds.setUserDetailsForTeacher(data);
      }, (error) => {

      });
  }


  setStandardAndRollNumber() {
    this.schoolMailService.getUserContext()
      .subscribe( (data) => {
        this.ds.setUserDetails(data);
      }, (error) => {

      });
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

  resend_otp() {
    this.startTimer();
    this.showSpinner = true;
  }

  changeInInput(event, id) {
    this.error = null;
    console.log(id);
    if (this.otpForm.valid) {
      console.log('valid form');
      // this.buttonClass = 'proceed-button1';
      this.disableProceedButton = false;
    } else {
      // this.buttonClass = 'proceed-button-inactive';
      console.log('in-valid form');
      this.disableProceedButton = true;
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

  formatMobileNum(mobileNum) {
    mobileNum = mobileNum.toString();
    const starsAtChars = [1, 2, 5, 6, 7];
    const chars = mobileNum.length;
    let finalNum = '';
    for (let i = 0; i < chars; i++) {
      const index = starsAtChars.indexOf(i);
      if (index > -1) {
        finalNum += '*';
      } else {
        finalNum += mobileNum.charAt(i);
      }
    }
  return finalNum;
  }

  loginUsingOTP() {
    this.navCtrl.push(RequestOtpPage, {loginType: this.loginType,
    addingUser: this.addingUser});
  }

}
