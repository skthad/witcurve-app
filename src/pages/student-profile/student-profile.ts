import { TeacherService } from './../../srvices/teacher.service';
import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams } from 'ionic-angular';
import * as moment from 'moment';
import {DataService} from "../../srvices/data.service";
import {MarksService} from "../../srvices/marks.service";
import {Observable} from "rxjs";
import {AttendancePage} from "../attendance/attendance";
import {TComposeMailPage} from "../t-compose-mail/t-compose-mail";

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
  testMarksData;
  assignmentMarksData;
  testAssignmentMarksData;

  course;
  studentObject;
  constructor(public navCtrl: NavController, public navParams: NavParams,
              private ds: DataService,
              private marksService: MarksService,
              public teacherService: TeacherService) {
    this.studentObject = this.navParams.get('studentObject');
    this.studentData = this.studentObject.student;
    this.course = this.navParams.get('course');
    this.courseId = this.course.id;
    this.course.section = this.studentObject.standard.section;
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
      this.marksService.getAllAssignmentMarksForAStudentInCourse(this.studentData['id'], this.courseId, this.user['termStartDate'], moment().format('YYYY-MM-DD')),
      this.marksService.getAllPublishedExamMarksForAStudentInCourse(this.studentData['id'], this.courseId, this.user['termStartDate'], moment().format('YYYY-MM-DD'), true, 'EXAM')
    )
      .subscribe( ([test, assignment, exam]) => {
        this.testMarksData = test;
        this.assignmentMarksData=  assignment;
        this.testAssignmentMarksData = [];
        this.examMarksData = exam;
        this.testMarksData.forEach((data) => {
          data.date = data.eventDTO.date;
          this.testAssignmentMarksData.push(data);
        });
        this.assignmentMarksData.forEach((data) => {
          data.date = data.eventDTO.date;
          this.testAssignmentMarksData.push(data);
        });
        this.examMarksData.forEach((data) => {
          data.date = data.examCourseDetailsDTO.date;
          this.testAssignmentMarksData.push(data);
        });
        this.testAssignmentMarksData.sort((a, b) => moment(a.date) < moment(b.date) ? -1 : 1);
        var testNum = 1;
        var assignmentNum = 1;
        for (let i = 0; i< this.testAssignmentMarksData.length; i++) {
          if (this.testAssignmentMarksData[i].eventDTO && this.testAssignmentMarksData[i].eventDTO.type == 'TEST') {
            this.testAssignmentMarksData[i].index = testNum;
            testNum += 1;
          } else  if (this.testAssignmentMarksData[i].eventDTO && this.testAssignmentMarksData[i].eventDTO.type == 'ASSIGNMENT') {
            this.testAssignmentMarksData[i].index = assignmentNum;
            assignmentNum += 1;
          }

        }

        
      }, (error) => {

      });



  }

  getExamMarks() {
    // this.marksService.getAllExamMarksForAStudentInCourse(this.studentData['id'], this.courseId, this.user['termStartDate'], moment().format('YYYY-MM-DD'))
    //   .subscribe( (data) => {
    //     this.examMarksData = data;
    //   }, (error) => {
    //
    //   });
  }

  getStudentData() {
      console.log(this.studentData);
      this.studentName =  this.studentData.firstName;
      if (this.studentData.middleName) {
        this.studentName += ' ' + this.studentData.middleName
      }
      if (this.studentData.lastName) {
        this.studentName += ' ' + this.studentData.lastName;
      }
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

  goToMessage() {
    this.navCtrl.push(TComposeMailPage, {
      course: this.course,
      studentObject: this.studentObject

    });
  }

  goToAttendance() {
    this.navCtrl.push(AttendancePage, {
      studentId: this.studentObject.student.id
    });
  }
  // ionViewWillEnter() {
  //   this.navCtrl.swipeBackEnabled = true;
  // }
}
