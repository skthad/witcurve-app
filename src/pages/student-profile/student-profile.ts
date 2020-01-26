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
  testAssignmentMarksData;
  testAssignmentGradeData;
  testAssignmentData;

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
  }

  ionViewDidLoad() {
  }

  getTestAssignmentMarks() {
    Observable.forkJoin(
      // this.marksService.getAllTestMarksForAStudentInCourse(this.user['studentId'], this.courseId, this.user['termStartDate'], moment().format('YYYY-MM-DD')),
      // this.marksService.getAllAssignmentMarksForAStudentInCourse(this.user['studentId'], this.courseId, this.user['termStartDate'], moment().format('YYYY-MM-DD')),
      // this.marksService.getAllPublishedExamMarksForAStudentInCourse(this.user['studentId'], this.courseId, this.user['termStartDate'], moment().format('YYYY-MM-DD'), true, 'EXAM'),
      this.marksService.getStudentMarksByStudentIdAndCourseId(this.studentData['id'], this.courseId, this.user['sessionStartDate'], moment().format('YYYY-MM-DD')),
      this.marksService.getAllGradesByStudentIdAndCourseId(this.studentData['id'], this.courseId, this.user['sessionStartDate'], moment().format('YYYY-MM-DD'))

    )
      .subscribe( ([allMarks, allGrades]) => {
        this.testAssignmentMarksData = allMarks;
        this.testAssignmentData = allMarks;
        this.testAssignmentGradeData = allGrades;
        for (let gradeData of this.testAssignmentGradeData) {
          this.testAssignmentData.push(gradeData);
        }
        this.testAssignmentData.sort((a, b) => ((a.examDate ? moment(a.examDate) : moment(a.eventOrExamDate)) < (b.examDate ? moment(b.examDate) : moment(b.eventOrExamDate)) ? -1 : 1));
        var testIndex = 1;
        var assignmentIndex = 1;
        var periodicTestIndex = 1;
        this.testAssignmentData.forEach((data) => {
          if (data.eventDTO) {
            if (data.eventDTO.type == 'TEST') {
              data.index = testIndex;
              testIndex++;
            } else if (data.eventDTO.type == 'ASSIGNMENT') {
              data.index = assignmentIndex;
              assignmentIndex++;
            } else if (data.eventDTO.type == 'PERIODIC_TEST') {
              data.index = periodicTestIndex;
              periodicTestIndex++;
            }
          }
        });
        
      }, (error) => {
        this.testAssignmentMarksData = [];
      });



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
