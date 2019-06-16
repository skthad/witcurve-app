import { Component } from '@angular/core';
import {IonicPage, ModalController, NavController, NavParams} from 'ionic-angular';
import { TeacherService } from '../../srvices/teacher.service';
import { TPasswordResetPage } from '../t-password-reset/t-password-reset';
import {DataService} from "../../srvices/data.service";
import {PasswordResetPage} from "../password-reset/password-reset";
import {CommonService} from "../../srvices/common.service";
import {CalendarComponentOptions, CalendarModal, CalendarModalOptions, CalendarResult} from "ion2-calendar";
import * as moment from "moment";

/**
 * Generated class for the TProfilePage page.
 *
 * See https://ionicframework.com/docs/components/#navigation for more info on
 * Ionic pages and navigation.
 */

@IonicPage()
@Component({
  selector: 'page-t-profile',
  templateUrl: 't-profile.html',
})
export class TProfilePage {
  firstName: string;
  middleName: string;
  lastName: string;
  mobileNumber_1 = '';
  dateOfBirth: string = '';
  teacherData: any;
  teacherBody: any;
  teacherName: string;
  emailId: string;
  secondaryPhone;
  edit = false;
  isClicked = false;
  dublicateSecondaryNumber;
  addresses = [];
  type =  'js-date';
  ifOpenCalendar = false;
  optionsRange: CalendarComponentOptions = {
    pickMode: 'single',
    from: new Date(1)
  };

  constructor(public navCtrl: NavController, public navParams: NavParams,
              private teacherService: TeacherService,
              private modalCtrl: ModalController,
              private commonService: CommonService,
              private ds: DataService) {
    this.teacherData = this.ds.getUser();
    this.getUserDetails();
    this.getStaffDetails();
  }

  getUserDetails() {
    this.firstName = this.teacherData.firstName;
    this.middleName = this.teacherData.middleName ;
    this.lastName = this.teacherData.lastName ;
    this.dateOfBirth = this.teacherData.dateOfBirth ;

    this.addresses.push(this.teacherData.address1);
    this.addresses.push(this.teacherData.address2);
    this.addresses.push(this.teacherData.city);
    this.teacherName = `${this.firstName} ${this.middleName} ${this.lastName}`;

  }
  onChange(event) {
    // this.dateOfBirth = moment(event).format('yyyy-MM-dd');
    this.ifOpenCalendar = false;
  }
  openCalendarModal() {
    if (this.edit) {
      this.ifOpenCalendar = true;
    }

  /*  if (!this.edit) {
      return
    }
    const options: CalendarModalOptions = {
      title: 'Date Of Birth',
      from: moment(this.dateOfBirth).toDate(),
      defaultScrollTo: moment(this.dateOfBirth).toDate(),
      defaultDate: moment(this.dateOfBirth).toDate(),
      canBackwardsSelected: true
    };
    let myCalendar =  this.modalCtrl.create(CalendarModal, {
      options: options
    });

    myCalendar.present();

    myCalendar.onDidDismiss((date: CalendarResult, type: string) => {
      console.log(date);
    })*/
  }

  getStaffDetails() {
    this.teacherService.getStaffDetails(this.teacherData.staffId)
      .subscribe( (data) => {
        this.teacherBody = data;
        this.mobileNumber_1 = data['primaryPhone'] ;
        this.secondaryPhone = data['secondaryPhone'];
        this.dublicateSecondaryNumber = data['secondaryPhone'];
        this.emailId = data['email'];
      }, (error) => {

      });
  }

  startEdit() {
    this.edit = !this.edit;

  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad ProfilePage');
  }

  managePasswords() {
    this.navCtrl.push(PasswordResetPage);
  }

  checkMobileNumber(event) {
    if (event.target.innerHTML && !isNaN(event.target.innerHTML) && (event.target.innerHTML % 1 == 0)) {
      this.dublicateSecondaryNumber = parseInt(event.target.innerHTML);
      if (event.target.innerHTML.toString().includes('.')) {
        event.target.innerHTML = parseInt(event.target.innerHTML);
      }      // event.target.innerHTML = this.mobileNos[i];
    } else if (!event.target.innerHTML) {
      this.dublicateSecondaryNumber = '';
    } else {
      event.target.innerHTML = this.dublicateSecondaryNumber;
    }
  }


    saveData() {
      let addresses = document.querySelectorAll('.addresses .p');
      this.addresses[0] = addresses[0].innerHTML;
      this.addresses[1] = addresses[1].innerHTML;
      this.addresses[2] = addresses[2].innerHTML;
      let emailArray = document.querySelectorAll('.email span');
      let myEmail = emailArray[0].innerHTML;
      if (!myEmail) {
        this.ds.presentToast('Please enter your email id.');
        return
      }
      if (!this.commonService.validateEmail(myEmail)) {
        this.ds.presentToast('Please enter a valid email');
        return
      }

      if (!this.addresses[0]) {
        this.ds.presentToast('The first address line cannot be empty');
        return
      }
      // this.mobileNosDublicate[1] = "" + this.mobileNosDublicate[1];
      // this.mobileNosDublicate[2] = "" + this.mobileNosDublicate[2];
      if (this.dublicateSecondaryNumber && this.dublicateSecondaryNumber.toString().length != 10) {
        this.ds.presentToast('Mobile number should be of 10 digits only');
        return;
      }

      if (this.dublicateSecondaryNumber && (parseInt(this.dublicateSecondaryNumber.toString()[0]) < 6)) {
        this.ds.presentToast('Please provide a valid mobile number');
        return;
      }
      if (this.dublicateSecondaryNumber) {
        this.secondaryPhone = this.dublicateSecondaryNumber;

      }


      let secondaryPhone = this.dublicateSecondaryNumber;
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
      if (secondaryPhone) {
        this.teacherBody.secondaryPhone = secondaryPhone;
      } else {
        this.teacherBody.secondaryPhone= null;
      }
      this.teacherBody.address1 = address1;
      this.teacherBody.address2 = address2;
      this.teacherBody.city = city;
      this.teacherBody.email = myEmail;
      this.teacherBody.dateOfBirth = moment(this.dateOfBirth).format('YYYY-MM-DD');
      // let body = {
      //   alternateMobileNumbers: alternateMobileNumbers,
      //   address1: address1,
      //   address2: address2,
      //   city: city
      // };
      this.isClicked = true;

      this.teacherService.updateStaff(this.teacherBody)
        .subscribe( (data) => {
          this.isClicked = false;
          let user = this.ds.getUser();
          user.secondaryPhone = data['secondaryPhone'];
          user.address1 = data['address1'];
          user.address2 = data['address2'];
          user.city = data['city'];
          user.dateOfBirth = data['dateOfBirth'];
          this.ds.setUser(user);
          this.toggleEdit();

        }, () => {
          this.isClicked = false;
        });
    }


    toggleEdit() {
      this.edit = !this.edit;
    }
}
