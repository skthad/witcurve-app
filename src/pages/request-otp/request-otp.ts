import {Component, ViewChild} from '@angular/core';
import {IonicPage, LoadingController, NavController, NavParams, Platform} from 'ionic-angular';
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {SetPasswordPage} from "../set-password/set-password";
import {DataService} from "../../srvices/data.service";
import {Storage} from "@ionic/storage";
import {ParentService} from "../../srvices/parent.service";
import {TabsPage} from "../tabs/tabs";
import {TabsTeacherPage} from "../tabs-teachers/tabs-teacher";
import {SchoolMailService} from "../../srvices/school-mail.service";
import {EventService} from "../../srvices/event.service";

/**
 * Generated class for the RequestOtpPage page.
 *
 * See https://ionicframework.com/docs/components/#navigation for more info on
 * Ionic pages and navigation.
 */

@IonicPage()
@Component({
  selector: 'page-request-otp',
  templateUrl: 'request-otp.html',
})
export class RequestOtpPage {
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

  otpForm: FormGroup;
  loginType: any;
  hasPassword;
  addingUser;
  forgotPassword;

  constructor(public navCtrl: NavController,
              private storage: Storage,
              private eventService: EventService,
              private platform: Platform,
              public navParams: NavParams,
              public formBuilder:FormBuilder,
              private parentService: ParentService,
              private schoolMailService: SchoolMailService,
              public loadingCtrl: LoadingController, public ds: DataService) {
    this.otpForm = this.formBuilder.group({
      first: ['', Validators.required],
      second: ['', Validators.required],
      third: ['', Validators.required],
      fourth: ['', Validators.required]
    });

    this.isOtpSent = false;
    this.secondsDisplay = null;
    this.showSpinner = false;
    this.loginType = this.navParams.get('loginType');
    this.hasPassword = this.ds.getLoggingUser()['hasPassword'];
    if (navParams.get('addingUser')) {
      this.addingUser = this.navParams.get('addingUser');
    }
    if (navParams.get('forgotPassword')) {
      this.forgotPassword = this.navParams.get('forgotPassword');
    }
    // this.otp1.setFocus();
  }

  ionViewWillEnter() {
   this.populateUserAndPhone();
  }

  populateUserAndPhone() {
    this.mobileNos =[];
    if (this.loginType === 'Parent') {
      let user = this.ds.getLoggingUser();
      this.mobileNos.push(user['mobileNumbers']);
      if (user['alternateMobileNumbers'] && user['alternateMobileNumbers'].length > 0) {
        let alternateMobileNumbers = user['alternateMobileNumbers'];
        for (let p = 0; p< alternateMobileNumbers.length; p++) {
          this.mobileNos.push(alternateMobileNumbers[p]);
        }
      }
    } else  {
      let user = this.ds.getLoggingUser();
      console.log('get user data -> ', user);
      if (user['primaryPhone']) {
        this.mobileNos.push(user['primaryPhone']);
      }
      if (user['secondaryPhone']) {
        this.mobileNos.push(user['secondaryPhone']);
      }
    }
    // this.mobileNos.push('8789358470');
}


  ionViewDidLoad() {
    console.log('ionViewDidLoad RequestOtpPage');
  }

  nextClick() {
    if (this.mobileNo && !this.isOtpSent) {
      if (!this.isClicked) {
        this.error = null;
        this.showSpinner = true;
        this.secondsDisplay = 0;
        this.startTimer();
        this.requestOTP();
      }
    } else if (this.mobileNo && !this.disableProceedButton) {
      this.error = null;
      if (!this.isClicked) {
        this.verify_otp();
      }
    } else if (!this.mobileNo) {
      this.error = 'Please select a mobile number';
    } else if (this.disableProceedButton) {
      this.error = 'Please enter OTP';
    }
  }

  requestOTP() {
    this.isClicked = true;
    this.ds.getOTPForParent(this.mobileNo, this.forgotPassword, this.ds.getLoggingUser()['userName']
    ).subscribe((data) => {
      this.isOtpSent = true;
      this.isClicked = false;
      if (this.forgotPassword)  {
        this.navCtrl.pop().then(
          () => {
            this.navParams.get('resolve')(this.mobileNo);
          }
        );
        return
      }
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

  getLoader() {
    return this.loadingCtrl.create({content: 'Loading, please wait..'});
  }

  verify_otp() {
    if (this.isClicked) {
      return;
    }
    if (this.otps[0]  == '' || this.otps[1] == '' || this.otps[2] == '' || this.otps[3] == '') {
      this.ds.presentToast('Please enter 4 digit password');
      return;
    }
    let otp = '' + this.otps.join('');
    this.isClicked = true;

    this.ds.validateOTPForParent(otp).subscribe((data) => {
      if (!this.forgotPassword) {
        this.storage.set('my_token', data['id_token']).then(() => {
          this.addPushToken();
          if (this.loginType === 'Parent') {
            this.ds.clearUser();
            this.setStandardAndRollNumber();
          } else {
            this.setUserContextForTeacher();
          }
          if (this.ds.getLoggingUser()['hasPassword']) {
            if (this.loginType === 'Parent') {
              this.navCtrl.setRoot(TabsPage);
            } else {
              this.navCtrl.setRoot(TabsTeacherPage);
            }
          } else {
            this.navCtrl.push(SetPasswordPage, {loginType: this.loginType});
          }
        });
      } else {
        this.navCtrl.pop().then(
          () => {
            this.navParams.get('resolve')(true);
          }
        );      }
      this.isClicked= false;

    }, (error) => {
      this.isClicked=false;
      this.ds.presentToast('Please Enter Correct OTP');
    });
  }

  addPushToken() {
    if (!this.platform.is('cordova')) {
      return
    }
    this.eventService.postToken(this.ds.getLoggingUser()['userId'])
      .subscribe( () => {

      });
  }

  setStandardAndRollNumber() {
    this.schoolMailService.getUserContext()
      .subscribe( (data) => {
        this.ds.setUserDetails(data);
      }, (error) => {

      });
  }

  setUserContextForTeacher() {
    this.schoolMailService.getUserContext()
      .subscribe( (data) => {
        this.ds.setUserDetailsForTeacher(data);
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
    this.requestOTP();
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


  loginUsingPassword() {
    this.navCtrl.pop();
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

}
