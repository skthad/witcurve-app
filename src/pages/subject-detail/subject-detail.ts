import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams } from 'ionic-angular';
import {ComposeMailPage} from "../parent-mail/compose-mail/compose-mail";
import {MeetingRequestPage} from "../parent-mail/meeting-request/meeting-request";
import {TeacherService} from "../../srvices/teacher.service";
import {Observable} from "rxjs";
import {MarksService} from "../../srvices/marks.service";
import {DataService} from "../../srvices/data.service";
import * as moment from 'moment';
import {animate, state, style, transition, trigger} from "@angular/animations";

/**
 * Generated class for the SubjectDetailPage page.
 *
 * See https://ionicframework.com/docs/components/#navigation for more info on
 * Ionic pages and navigation.
 */

@IonicPage()
@Component({
  selector: 'page-subject-detail',
  templateUrl: 'subject-detail.html',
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
      transition('open => close', animate('250ms ease-out')),
      transition('close => open', animate('250ms ease-in'))
    ])
  ]
})
export class SubjectDetailPage {
  subjectName;
  teachers;
  firstTeacher;
  courseId;
  courseContents;
  error = false;
  errorMsg;
  courseContentParent = [];
  user;
  courseContentMap = new Map();
  testMarksData;
  assignmentMarksData;
  examMarksData;
  testAssignmentMarksData;

  constructor(public navCtrl: NavController,
              private marksService: MarksService,
              private ds: DataService,
              private teacherService: TeacherService,
              public navParams: NavParams) {
    this.teachers = this.navParams.get('teacher' );
    this.firstTeacher = this.teachers[0];
    this.courseId = this.firstTeacher.course.id;
    this.user = this.ds.getUser();
  }

  ionViewWillEnter()  {
    // this.error = true;

  }

  getCourseContent() {
    this.error = true;
    this.teacherService.getCourseContentsByCourse(this.courseId)
      .subscribe( (data) => {
        this.error = false;
        this.courseContents = data;
        this.populateCourseContent();
      }, (error) => {
        this.error = false;
        this.errorMsg = error['error']['Error Message'];
      });
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad SubjectDetailPage');
    this.getCourseContent();
    this.getTestAssignmentMarks()
  }

  openDirectMsg(teacher){
    let teacherName = teacher.teacher.firstName;
    if (teacher.teacher.middleName) {
      teacherName += ' ' + teacher.teacher.middleName;
    }
    if (teacher.teacher.lastName) {
      teacherName += ' ' + teacher.teacher.lastName;
    }
    this.navCtrl.push(ComposeMailPage, {
      recipient: this.firstTeacher.course.displayName,
      teacherUserId: teacher.teacher.userId,
      teacherName: teacherName,
      courserTeacherDTOId: teacher.id
    });  }

  opemMeetingRequest(teacher) {
    let teacherName = teacher.teacher.firstName;
    if (teacher.teacher.middleName) {
      teacherName += ' ' + teacher.teacher.middleName;
    }
    if (teacher.teacher.lastName) {
      teacherName += ' ' + teacher.teacher.lastName;
    }
    this.navCtrl.push(MeetingRequestPage, {
      recipient: this.firstTeacher.course.displayName,
      teacherUserId: teacher.teacher.userId,
      teacherName: teacherName,
      courserTeacherDTOId: teacher.id
    });
  }

  populateCourseContent() {
    for (let course of this.courseContents) {
      if (!course.parentContentId) {
        this.courseContentParent.push(course);
      } else {
        if (!this.courseContentMap.has(course.parentContentId)) {
          let array = [];
          array.push(course);
          this.courseContentMap.set(course.parentContentId, array);
        } else {
          let array = this.courseContentMap.get(course.parentContentId);
          array.push(course);
          this.courseContentMap.set(course.parentContentId, array);
        }
      }
    }
  }

  toggleSection(i) {
    this.courseContentParent[i].open = !this.courseContentParent[i].open;
  }

  getTestAssignmentMarks() {
    this.testMarksData = [];
    this.assignmentMarksData = [];
    this.examMarksData = [];
    Observable.forkJoin(
      // this.marksService.getAllTestMarksForAStudentInCourse(this.user['studentId'], this.courseId, this.user['termStartDate'], moment().format('YYYY-MM-DD')),
      // this.marksService.getAllAssignmentMarksForAStudentInCourse(this.user['studentId'], this.courseId, this.user['termStartDate'], moment().format('YYYY-MM-DD')),
      // this.marksService.getAllPublishedExamMarksForAStudentInCourse(this.user['studentId'], this.courseId, this.user['termStartDate'], moment().format('YYYY-MM-DD'), true, 'EXAM'),
      this.marksService.getStudentMarksByStudentIdAndCourseId(this.user['studentId'], this.courseId, this.user['sessionStartDate'], moment().format('YYYY-MM-DD'))
    )
      .subscribe( ([all]) => {
        this.testAssignmentMarksData = all;
        var testIndex = 1;
        var assignmentIndex = 1;
        var periodicTestIndex = 1;
        this.testAssignmentMarksData.forEach((data) => {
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
        // this.testMarksData = test;
        // this.assignmentMarksData=  assignment;
        // this.testAssignmentMarksData = [];
        // this.examMarksData = exam;
        // this.testMarksData.forEach((data) => {
        //   data.date = data.eventDTO.date;
        //   this.testAssignmentMarksData.push(data);
        // });
        // this.assignmentMarksData.forEach((data) => {
        //   data.date = data.eventDTO.date;
        //   this.testAssignmentMarksData.push(data);
        // });
        // this.examMarksData.forEach((data) => {
        //   data.date = data.examCourseDetailsDTO.date;
        //   this.testAssignmentMarksData.push(data);
        // });
        // this.testAssignmentMarksData.sort((a, b) => moment(a.date) < moment(b.date) ? -1 : 1);
        // var testNum = 1;
        // var assignmentNum = 1;
        // for (let i = 0; i< this.testAssignmentMarksData.length; i++) {
        //   if (this.testAssignmentMarksData[i].eventDTO && this.testAssignmentMarksData[i].eventDTO.type == 'TEST') {
        //     this.testAssignmentMarksData[i].index = testNum;
        //     testNum += 1;
        //   } else  if (this.testAssignmentMarksData[i].eventDTO && this.testAssignmentMarksData[i].eventDTO.type == 'ASSIGNMENT') {
        //     this.testAssignmentMarksData[i].index = assignmentNum;
        //     assignmentNum += 1;
        //   }
        //
        // }


      }, (error) => {

      });



  }


  getSubtopics(parentContentId) {
    return this.courseContentMap.get(parentContentId);
  }

}
