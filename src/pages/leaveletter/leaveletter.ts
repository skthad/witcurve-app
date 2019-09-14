
import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams } from 'ionic-angular';
import { ApplyleavePage } from '../applyleave/applyleave';
import {SchoolMailService} from "../../srvices/school-mail.service";
import {DataService} from "../../srvices/data.service";
import {TeacherService} from "../../srvices/teacher.service";
import {TApplyLeavePage} from "../t-apply-leave/t-apply-leave";
import * as moment from 'moment';
import {animate, state, style, transition, trigger} from "@angular/animations";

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
  animations: [
    trigger('openClose', [
      state('open', style({
        overflow: 'hidden',
        height: '*',
        width: '*'
      })),
      state('close',   style({
        opacity: '0',
        overflow: 'hidden',
        height: '0px',
        width: '0px'
      })),
      transition('open => close', animate('300ms ease-out')),
      transition('close => open', animate('300ms ease-in'))
    ])
  ]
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
  viewType;
  submittedLettersForTeacher;
  receivedLetterForTeacher;
  standardForClassTeacher = [];
  ifDisableClick =  false;
  private received = false;
  constructor(public navCtrl: NavController, public navParams: NavParams,
              private schoolMailService: SchoolMailService,
              private teacherService: TeacherService,
              private ds: DataService) {
    this.user = this.ds.getUser();
    if (this.navParams.get('received')) {
      this.received = this.navParams.get('received');
    }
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
    let toDate = this.user['termEndDate'];
    this.viewType = 'submitted';
    if (this.received) {
      this.getStandardForClassTeacher(termStartDate, toDate);
    } else  if (this.user.loginType === 'Parent') {
      this.leaveApplicationForStudent(termStartDate, toDate);
    } else {
      this.leaveApplicationForTeacher(termStartDate, toDate);
    }
  }


  getStandardForClassTeacher(fromDate, toDate) {
    let teacherForClasses = this.user['teacherForClasses'];
    for (let i = 0; i < teacherForClasses.length; i++) {
      if (teacherForClasses[i].classTeacherId === this.user['staffId']) {
        this.standardForClassTeacher.push(teacherForClasses[i]);
      }
    }
    this.receivedLetterForTeacher = [];
    if (this.standardForClassTeacher.length > 0 ) {
      for (let standard of this.standardForClassTeacher) {
        this.getLeaveApplicationForClass(standard, fromDate, toDate);
      }
    }
  }

  getLeaveApplicationForClass(standard, fromDate, toDate) {
    this.teacherService.getLeaveApplicationForAllStudentInStandard(fromDate, toDate, standard.id)
      .subscribe( (data) => {
        let response = data;
        let valuesData = Object.keys(response).map((key) => response[key]);
          for (let values of valuesData) {
            for (let value of values) {
              value.reason = value.reason.split('_').join(' ');
              this.receivedLetterForTeacher.push(value);
              this.submittedLetters = this.receivedLetterForTeacher
            }
          }
        }, (error) => {

      });
  }


  leaveApplicationForTeacher(termStartDate, toDate) {
    this.teacherService.getStaffLeaveApplication(this.user['staffId'],termStartDate, toDate)
      .subscribe( (data) => {

        this.submittedLettersForTeacher = data[this.user['staffId']];
        this.submittedLettersForTeacher.forEach( (data) => {
          data.reason = data.reason.split('_').join(' ');
        });
        this.populateOpenedView(false);
      }, (error) => {

      })
  }

  leaveApplicationForStudent(termStartDate, toDate) {
    this.schoolMailService.getLeaveApplicationsForStudent(this.user['studentId'],termStartDate, toDate)
      .subscribe( (data) => {

        this.submittedLetters = data[this.user['studentId']];
        this.submittedLetters.forEach( (data) => {
          data.reason = data.reason.split('_').join(' ');
        });
        this.populateOpenedView();
      }, (error) => {

      })
  }

  toggleView(i) {
    if (!this.ifDisableClick) {
      this.opened[i] = !this.opened[i];
    }
  }

  getView(i) {
    return this.opened[i];
  }

  populateOpenedView(ifReceived?) {
    if (this.user.loginType === 'Teacher') {
      if (ifReceived) {

        this.submittedLetters = this.receivedLetterForTeacher;
        this.submittedLetters.sort((a, b) => (moment(a.fromLeaveDate) < moment(b.fromLeaveDate) ? 1 : -1));

      } else {
        this.submittedLetters = this.submittedLettersForTeacher;
      }
    }
    let open: boolean;
    for (let submit of this.submittedLetters) {
      open = false;
      this.opened.push(open);
    }
    this.opened[0] = true;
  }

  goToOtherPage(otherPage) {
    if (this.user.loginType === 'Parent') {
      this.navCtrl.push(otherPage);
    } else {
      this.navCtrl.push(TApplyLeavePage);
    }
  }

  approve(message, index, statusType) {
    this.ifDisableClick = true;
    this.submittedLetters[index].approveWait= true;
    let applicationId = message.id;
    this.teacherService.approveLeaveApplication(applicationId, this.user['staffId'], statusType).
    subscribe((res) => {
      this.ifDisableClick = false;
      this.submittedLetters[index].approveWait= false;
      this.submittedLetters[index].status =statusType;
      if (res) {
        console.log('approval res', res);
      }
    }, (error) => {
      this.ifDisableClick = true;
      this.submittedLetters[index].approveWait= false;
    });
  }
}
