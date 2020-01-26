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
  assignmentMarksData;
  examMarksData;
  testAssignmentMarksData;
  testAssignmentGradeData;
  testAssignmentData;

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
    Observable.forkJoin(
      // this.marksService.getAllTestMarksForAStudentInCourse(this.user['studentId'], this.courseId, this.user['termStartDate'], moment().format('YYYY-MM-DD')),
      // this.marksService.getAllAssignmentMarksForAStudentInCourse(this.user['studentId'], this.courseId, this.user['termStartDate'], moment().format('YYYY-MM-DD')),
      // this.marksService.getAllPublishedExamMarksForAStudentInCourse(this.user['studentId'], this.courseId, this.user['termStartDate'], moment().format('YYYY-MM-DD'), true, 'EXAM'),
      this.marksService.getStudentMarksByStudentIdAndCourseId(this.user['studentId'], this.courseId, this.user['sessionStartDate'], moment().format('YYYY-MM-DD')),
      this.marksService.getAllGradesByStudentIdAndCourseId(this.user['studentId'], this.courseId, this.user['sessionStartDate'], moment().format('YYYY-MM-DD'))
    )
      .subscribe( ([allMarks, allGrades]) => {
        this.testAssignmentMarksData = allMarks;
        this.testAssignmentData = allMarks;
        this.testAssignmentGradeData = allGrades;
        for ( let gradeMark of this.testAssignmentGradeData) {
          this.testAssignmentData.push(gradeMark);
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
          this.testAssignmentData = [];
      });



  }


  getSubtopics(parentContentId) {
    return this.courseContentMap.get(parentContentId);
  }

}
