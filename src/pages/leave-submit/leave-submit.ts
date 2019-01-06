import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams } from 'ionic-angular';
import {SchoolMailService} from "../../srvices/school-mail.service";
import {DataService} from "../../srvices/data.service";

/**
 * Generated class for the LeaveSubmitPage page.
 *
 * See https://ionicframework.com/docs/components/#navigation for more info on
 * Ionic pages and navigation.
 */

@IonicPage()
@Component({
  selector: 'page-leave-submit',
  templateUrl: 'leave-submit.html',
})
export class LeaveSubmitPage {
  fromDate:any;
  toDate:any;
  leaveReason: any;
  reasonDetails: string;
  studentName: 'Mahendra Varma';
  user;
  guardians;
  guardianId;
  constructor(public navCtrl: NavController, public navParams: NavParams,
              private schoolMailService: SchoolMailService,
              private ds: DataService) {
    this.fromDate = this.navParams.get('fromDate');
    this.toDate = this.navParams.get('toDate');
    this.user = this.ds.getUser();
  }

  ionViewWillEnter() {
    this.getGuardians();
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad LeaveSubmitPage');
  }

  getGuardians() {
    this.schoolMailService.getGuardiansByStudentId(this.user['studentId'])
      .subscribe( (data) => {
        this.guardians = data;
      }, (error) => {

      });
  }

  submit() {
    let toDate = new Date(this.toDate).toLocaleDateString('sv-SE');
    let fromDate = new Date(this.fromDate).toLocaleDateString('sv-SE');
    this.schoolMailService.createLeaveApplication(this.leaveReason, 'STUDENT', this.user['sessionId'], this.user['studentId'], this.guardianId, fromDate, toDate, this.reasonDetails)
      .subscribe( (data) => {

      }, (error) => {

      })
  }
}
