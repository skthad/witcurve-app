import { TeacherService } from './../../srvices/teacher.service';
import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams } from 'ionic-angular';
import * as moment from 'moment';
import {DataService} from "../../srvices/data.service";
import {MarksService} from "../../srvices/marks.service";
import {Observable} from "rxjs";

/**
 * Generated class for the StudentProfilePage page.
 *
 * See https://ionicframework.com/docs/components/#navigation for more info on
 * Ionic pages and navigation.
 */

@IonicPage()
@Component({
  selector: 'page-student-profile',
  templateUrl: 'student-profile.html',
})
export class StudentProfilePage {
  studentId: number;
  studentData: any;
  studentName: string;
  dateOfBirth: any;
  registeredMobileNumber: any;
  email = '';
  address1: any;
  city: any;
  user;
  courseId;
  examMarksData;
  constructor(public navCtrl: NavController, public navParams: NavParams,
              private ds: DataService,
              private marksService: MarksService,
              public teacherService: TeacherService) {
    this.studentData = this.navParams.get('student');
    this.courseId = this.navParams.get('courseId');
    this.user = this.ds.getUser();
    this.getStudentData();
    this.getTestAssignmentMarks();
    this.getExamMarks()
  }

  ionViewDidLoad() {
  }

  getTestAssignmentMarks() {
    Observable.forkJoin(
      this.marksService.getAllTestMarksForAStudentInCourse(this.studentData['id'], this.courseId, this.user['termStartDate'], moment().format('YYYY-MM-DD')),
      this.marksService.getAllAssignmentMarksForAStudentInCourse(this.studentData['id'], this.courseId, this.user['termStartDate'], moment().format('YYYY-MM-DD'))
    )
      .subscribe( ([test, assignment]) => {
        
      }, (error) => {

      });



  }

  getExamMarks() {
    this.marksService.getAllExamMarksForAStudentInCourse(this.studentData['id'], this.courseId, this.user['termStartDate'], moment().format('YYYY-MM-DD'))
      .subscribe( (data) => {
        this.examMarksData = data;
      }, (error) => {

      });
  }

  getStudentData() {
      console.log(this.studentData);
      this.studentName = `${ this.studentData.firstName } ${ this.studentData.middleName } ${ this.studentData.lastName }`;
      this.dateOfBirth = moment(this.studentData.dateOfBirth).format('D MMM YYYY');
      this.registeredMobileNumber = this.studentData.registeredMobileNumber;
      // this.email = this.studentData.user.email || this.email;
      this.address1 = this.studentData.address1;
      this.address1 = this.studentData.address2;
      this.city = this.studentData.city;
      if (this.studentData.email) {
        this.email = this.studentData.email;
      }

  }

  // ionViewWillEnter() {
  //   this.navCtrl.swipeBackEnabled = true;
  // }
}
