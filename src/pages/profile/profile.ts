import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams } from 'ionic-angular';
import {DataService} from "../../srvices/data.service";
import {SchoolMailService} from "../../srvices/school-mail.service";
import {PasswordResetPage} from "../password-reset/password-reset";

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
  dateOfBirth: string = 'XX/XX/XXXX';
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

  constructor(public navCtrl: NavController, public navParams: NavParams,
              private ds: DataService,
              private schoolMailService: SchoolMailService) {

  }

  ionViewWillEnter() {
    this.user = this.ds.getUser();
    this.generateUserDetails();
    this.getGuardians();
    this.getUserContext();
  }

  ionViewWillLeave() {
    this.addresses = [];
    this.mobileNos = [];
  }

  getGuardians() {
    this.schoolMailService.getGuardiansByStudentId(this.user['studentId'])
      .subscribe( (data) => {
        this.guardians = data;
      }, (error) => {
      });
  }

  getUserContext() {
    this.schoolMailService.getUserContext()
      .subscribe( (data) => {
        if (data && data['currentUser']) {
          this.currentUser= data['currentUser'];
          if (this.currentUser['email']) {
            this.email = this.currentUser['email'];
          }
        }
        if (data && data['studentStandardDTO'] && data['studentStandardDTO']['student']) {
          this.student = data['studentStandardDTO']['student'];
          if (this.student['address1']) {
            this.addresses.push(this.student['address1']);
          }
          if (this.student['address2']) {
            this.addresses.push(this.student['address2']);
          }
          if (this.student['city']) {
            this.addresses.push(this.student['city']);
          }
        }
      }, (error) => {

      });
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
    this.mobileNos.push(this.user['mobileNumbers'])
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad ProfilePage');
  }

  managePasswords() {
    this.navCtrl.push(PasswordResetPage)
  }

}
