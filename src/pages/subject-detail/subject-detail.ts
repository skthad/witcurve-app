import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams } from 'ionic-angular';
import {ComposeMailPage} from "../parent-mail/compose-mail/compose-mail";
import {MeetingRequestPage} from "../parent-mail/meeting-request/meeting-request";
import {TeacherService} from "../../srvices/teacher.service";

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
  courseContentMap = new Map();

  constructor(public navCtrl: NavController,
              private teacherService: TeacherService,
              public navParams: NavParams) {
    this.teachers = this.navParams.get('teacher' );
    this.firstTeacher = this.teachers[0];
    this.courseId = this.firstTeacher.course.id;
  }

  ionViewWillEnter()  {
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
      recipient: this.firstTeacher.course.masterSubject,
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
      recipient: this.firstTeacher.course.masterSubject,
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

  getSubtopics(parentContentId) {
    return this.courseContentMap.get(parentContentId);
  }

}
