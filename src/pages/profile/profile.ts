import { Component } from '@angular/core';
import {IonicPage, MenuController, NavController, NavParams} from 'ionic-angular';
import {DataService} from "../../srvices/data.service";
import {SchoolMailService} from "../../srvices/school-mail.service";
import {PasswordResetPage} from "../password-reset/password-reset";
import {RequestOtpPage} from "../request-otp/request-otp";
import {ParentService} from "../../srvices/parent.service";
import {CommonService} from "../../srvices/common.service";
import {CalendarComponentOptions} from "ion2-calendar";
import * as moment from "moment";

/**
 * Generated class for the ProfilePage page.
 *
 * See https://ionicframework.com/docs/components/#navigation for more info on
 * Ionic pages and navigation.
 */

@IonicPage()
@Component({
  selector: 'page-profile',
  templateUrl: 'profile.html',
})
export class ProfilePage {
  studentName: string = 'Terminator II';
  classAndSection: string = '10th, A';
  dateOfBirth: string = '';
  addmissionId: string = 'XXXXXXX';
  mobileNumber_1 = 9988998801;
  mobileNumber_2 = 9988998802;
  smsStatusMobile_1: boolean = true;
  smsStatusMobile_2: boolean = false;
  user;
  guardians;
  admissionId;
  email;
  currentUser;
  student;
  addresses = [];

  mobileNos = [];
  mobileNosDublicate = [];
  edit= false;
  isClicked;
  studentBody;
  type =  'js-date';
  ifOpenCalendar = false;
  optionsRange: CalendarComponentOptions = {
    pickMode: 'single',
    from: new Date(1)
  };
  constructor(public navCtrl: NavController, public navParams: NavParams,
              private ds: DataService,
              private menuCtrl: MenuController,
              private parentService: ParentService,
              private commonService: CommonService,
              private schoolMailService: SchoolMailService) {
    this.user = this.ds.getUser();
    this.getParentDetails();
    this.generateUserDetails();
  }

  ionViewWillEnter() {
    this.generateUserDetails();
    this.getUserContext();
  }

  ionViewWillLeave() {
    this.addresses = [];
    this.mobileNos = [];
    if (this.user.loginType === 'Parent') {
      this.menuCtrl.enable(true, 'parentMenu');
    } else {
      this.menuCtrl.enable(true, 'teacherMenu');
    }
  }

  onChange(event) {
    // this.dateOfBirth = moment(event).format('yyyy-MM-dd');
    this.ifOpenCalendar = false;
  }
  openCalendarModal() {
    if (this.edit) {
      this.ifOpenCalendar = true;
    }
  }


  getUserContext() {
    this.student = this.user.student;
    // if (this.student['address1']) {
      this.addresses.push(this.student['address1']);
    // }
    // if (this.student['address2']) {
      this.addresses.push(this.student['address2']);
    // }
    // if (this.student['city']) {
      this.addresses.push(this.student['city']);
    // }
  }

  generateUserDetails() {
  this.studentName = this.user['firstName'];
    if (this.user['middleName']) {
      this.studentName += ' ' + this.user['middleName'];
    }
    if (this.user['lastName']) {
      this.studentName += ' ' + this.user['lastName'];
    }
    this.classAndSection  =this.user['grade'] + ', ' + this.user['section'];
    this.dateOfBirth = this.user['dateOfBirth'];
    this.addmissionId = this.user['admissionId'];

    // this.email = this.user.email;
  }
  addRowForMobile() {
    this.mobileNos.push('');
    this.mobileNosDublicate.push('');

  }

  getParentDetails() {
    this.parentService.getStudent(this.user['studentId'])
      .subscribe( (data) => {
        this.studentBody = data;
        this.mobileNos.push(data['registeredMobileNumber']);
        this.mobileNosDublicate.push(data['registeredMobileNumber']);
        if (data['alternateMobileNumbers'] && data['alternateMobileNumbers'].length > 0) {
          let alternateMobileNumbers = data['alternateMobileNumbers'];
          for (let p = 0; p< alternateMobileNumbers.length; p++) {
            this.mobileNos.push(alternateMobileNumbers[p]);
            this.mobileNosDublicate.push(alternateMobileNumbers[p]);
          }
        }
        this.email = data['email'];
      }, (error) => {

      });
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad ProfilePage');
  }

  managePasswords() {
    if (this.user['hasPassword']) {
      this.navCtrl.push(PasswordResetPage)
    } else {
      this.menuCtrl.enable(false, 'teacherMenu');
      this.menuCtrl.enable(false, 'parentMenu');
      this.navCtrl.push(RequestOtpPage, {
        loginType: 'Parent'
      });
    }
  }
  checkMobileNumber(event, i) {
    if (event.target.innerHTML && !isNaN(event.target.innerHTML) && (event.target.innerHTML % 1 == 0)) {
      this.mobileNosDublicate[i] = parseInt(event.target.innerHTML);
      if (event.target.innerHTML.toString().includes('.')) {

        event.target.innerHTML = parseInt(event.target.innerHTML);

      }      // event.target.innerHTML = this.mobileNos[i];
    } else if (!event.target.innerHTML) {
      this.mobileNosDublicate.splice(i,1);
      this.mobileNos.splice(i,1);
    }
    else {
      event.target.innerHTML = this.mobileNosDublicate[i];
    }

    // let element = document.getElementsByClassName('label label-ios label-md')[i] as HTMLElement;
    // setTimeout( () => {
    //   element.blur();
    //   element.focus();
    // }, 0);
  }



  saveData() {
    let addresses = document.querySelectorAll('.std-text .p');
    this.addresses[0] = addresses[0].innerHTML;
    this.addresses[1] = addresses[1].innerHTML;
    this.addresses[2] = addresses[2].innerHTML;
    let emailArray = document.querySelectorAll('.email span');
    let myEmail = emailArray[0].innerHTML;
    if (!myEmail) {
    } else if (!this.commonService.validateEmail(myEmail)) {
      this.ds.presentToast('Please enter a valid email');
      return
    }

    if (!this.addresses[0]) {
      this.ds.presentToast('The first address line cannot be empty');
      return
    }
    // this.mobileNosDublicate[1] = "" + this.mobileNosDublicate[1];
    // this.mobileNosDublicate[2] = "" + this.mobileNosDublicate[2];
    if (this.mobileNosDublicate[1] && this.mobileNosDublicate[1].toString().length != 10) {
      this.ds.presentToast('Mobile number should be of 10 digits only');
      return;
    }
    if (this.mobileNosDublicate[2] &&  this.mobileNosDublicate[2].toString().length != 10) {
      this.ds.presentToast('Mobile number should be of 10 digits only');
      return;
    }
    if (this.mobileNosDublicate[1] && (parseInt(this.mobileNosDublicate[1].toString()[0]) < 6)) {
      this.ds.presentToast('Please provide a valid mobile number');
      return;
    }
    if (this.mobileNosDublicate[2] && (parseInt(this.mobileNosDublicate[2].toString()[0]) < 6)) {
      this.ds.presentToast('Please provide a valid mobile number');
      return;
    }
    if (this.mobileNosDublicate[1]) {
      this.mobileNos[1] = this.mobileNosDublicate[1];

    }
    if (this.mobileNosDublicate[2]) {
      this.mobileNos[2] = this.mobileNosDublicate[2];

    }


    let alternateMobileNumbers = [];
    if (this.mobileNos[1]) {
      alternateMobileNumbers.push("" +this.mobileNos[1]);
    }
    if (this.mobileNos[2]) {
      alternateMobileNumbers.push("" + this.mobileNos[2]);
    }
    let address1 = '';
    if (this.addresses[0]) {
      address1 = this.addresses[0];
    }

    let address2 = '';
    if (this.addresses[1]) {
      address2 = this.addresses[1];
    }
    let city = '';
    if (this.addresses[2]) {
      city = this.addresses[2];
    }
    this.studentBody.alternateMobileNumbers = alternateMobileNumbers;
    this.studentBody.address1 = address1;
    this.studentBody.address2 = address2;
    this.studentBody.city = city;
    if (myEmail) {
      this.studentBody.email = myEmail;
    } else {
      this.studentBody.email = null;
    }
    this.studentBody.dateOfBirth = moment(this.dateOfBirth).format('YYYY-MM-DD');
    // let body = {
    //   alternateMobileNumbers: alternateMobileNumbers,
    //   address1: address1,
    //   address2: address2,
    //   city: city
    // };
    this.isClicked = true;

    this.parentService.updateStudent(this.studentBody)
      .subscribe( (data) => {
        this.isClicked = false;
        let user = this.ds.getUser();
        user.alternateMobileNumbers = data['alternateMobileNumbers'];
        user.student = data;
        this.ds.setUser(user);
        this.toggleEdit();
      }, () => {
        this.isClicked = false;
      });


  }

  toggleEdit() {
    this.edit = !this.edit;
  }

  startEdit() {
    this.toggleEdit();

  }

}
