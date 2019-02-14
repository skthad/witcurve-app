
import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams } from 'ionic-angular';
import { ApplyleavePage } from '../applyleave/applyleave';
import {SchoolMailService} from "../../srvices/school-mail.service";
import {DataService} from "../../srvices/data.service";
import {TeacherService} from "../../srvices/teacher.service";
import {TApplyLeavePage} from "../t-apply-leave/t-apply-leave";

/**
 * Generated class for the LeaveletterPage page.
 *
 * See https://ionicframework.com/docs/components/#navigation for more info on
 * Ionic pages and navigation.
 */

@IonicPage()
@Component({
  selector: 'page-leaveletter',
  templateUrl: 'leaveletter.html',
})
export class LeaveletterPage {
  /*submitedLetters = [
    {
      'date': '21-july-2018',
      'acknowledged': true,
      studentIdName: 'DHI_STUDENT_ID_01',
      name: 'Dhiraj',
      rollNo: 67,
      classSec: '25A',
      reason: 'reason',
      description: 'description',
      days: 1,
      startDate: '21-july-2018',
      endDate: '21-july-2018',
      relationShip: 'father'

    },
    {
      'date': '25-july-2018',
      'acknowledged': false,
      studentIdName: 'DHI_STUDENT_ID_03',
      name: 'Mahendra',
      rollNo: 23,
      classSec: '3A',
      reason: 'reason',
      description: 'description',
      days: 2,
      startDate: '25-july-2018',
      endDate: '27-july-2018',
      relationShip: 'guardian'
    }
  ];*/

  submittedLetters :any;
  opened = [];
  applyleavePage:any = ApplyleavePage;
  user;
  constructor(public navCtrl: NavController, public navParams: NavParams,
              private schoolMailService: SchoolMailService,
              private teacherService: TeacherService,
              private ds: DataService) {
    this.user = this.ds.getUser();
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad LeaveletterPage');
  }

  ionViewWillEnter() {
    this.getLeaveApplication();
  }

  getLeaveApplication() {
    let teraDates = this.user['termStartDate'].split('-');
    let termStartDate = new Date(teraDates[0], parseInt(teraDates[1]) - 1, teraDates[2] ).toLocaleDateString('sv-SE');
    let toDate = new Date().toLocaleDateString('sv-SE');
    if (this.user.loginType === 'Parent') {
      this.leaveApplicationForStudent(termStartDate, toDate);
    } else {
      this.leaveApplicationForTeacher(termStartDate, toDate);
    }

  }

  leaveApplicationForTeacher(termStartDate, toDate) {
    this.teacherService.getStaffLeaveApplication(this.user['staffId'],termStartDate, toDate)
      .subscribe( (data) => {

        this.submittedLetters = data[this.user['staffId']];
        this.populateOpenedView();
      }, (error) => {

      })
  }

  leaveApplicationForStudent(termStartDate, toDate) {
    this.schoolMailService.getLeaveApplicationsForStudent(this.user['studentId'],termStartDate, toDate)
      .subscribe( (data) => {

        this.submittedLetters = data[this.user['studentId']];
        this.populateOpenedView();
      }, (error) => {

      })
  }

  toggleView(i) {
    this.opened[i] = !this.opened[i];
  }

  getView(i) {
    return this.opened[i];
  }

  populateOpenedView() {
    let open: boolean;
    for (let submit of this.submittedLetters) {
      open = false;
      this.opened.push(open);
    }
  }

  goToOtherPage(otherPage) {
    if (this.user.loginType === 'Parent') {
      this.navCtrl.push(otherPage);
    } else {
      this.navCtrl.push(TApplyLeavePage);
    }
  }
}
