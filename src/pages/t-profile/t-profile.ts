import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams } from 'ionic-angular';
import { TeacherService } from '../../srvices/teacher.service';
import { TPasswordResetPage } from '../t-password-reset/t-password-reset';
import {DataService} from "../../srvices/data.service";
import {PasswordResetPage} from "../password-reset/password-reset";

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
  mobileNumber_1 = 'XXXXXXXXXX';
  dateOfBirth: string = 'XX/XX/XXXX';
  teacherData: any;
  address1: string;
  address2: string;
  address3: string;
  teacherName: string;
  emailId: string;
  secondaryPhone;

  constructor(public navCtrl: NavController, public navParams: NavParams,
              private ds: DataService) {
    this.teacherData = this.ds.getUser();
    this.getUserDetails();
  }

  getUserDetails() {
    this.firstName = this.teacherData.firstName;
    this.middleName = this.teacherData.middleName ;
    this.lastName = this.teacherData.lastName ;
    this.mobileNumber_1 = this.teacherData.primaryPhone ;
    this.dateOfBirth = this.teacherData.dateOfBirth ;
    this.address1 = this.teacherData.address1;
    this.address2 = this.teacherData.address2;
    this.address3 = this.teacherData.city;
    this.teacherName = `${this.firstName} ${this.middleName} ${this.lastName}`;
    this.secondaryPhone = this.teacherData.secondaryPhone;
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad ProfilePage');
  }

  managePasswords() {
    this.navCtrl.push(PasswordResetPage);
  }

}
