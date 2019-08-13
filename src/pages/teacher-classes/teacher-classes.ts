import { Subject } from 'rxjs/Subject';
import { TeacherService } from './../../srvices/teacher.service';
import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams } from 'ionic-angular';
import { StudentsListPage } from '../students-list/students-list';
import {DataService} from "../../srvices/data.service";
import {TSyllabusPage} from "../t-syllabus/t-syllabus";
import {
  trigger,
  state,
  style,
  animate,
  transition
} from '@angular/animations';

/**
 * Generated class for the TeacherClassesPage page.
 *
 * See https://ionicframework.com/docs/components/#navigation for more info on
 * Ionic pages and navigation.
 */

@IonicPage()
@Component({
  selector: 'page-teacher-classes',
  templateUrl: 'teacher-classes.html',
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
      transition('open => close', animate('500ms ease-out')),
      transition('close => open', animate('500ms ease-in'))
    ])
  ]
})
export class TeacherClassesPage {
user;
arraysData = ['STUDENT LIST', 'SYLLABUS'];
  classesAssignedToTeacher: any;
  constructor(public navCtrl: NavController,
              private ds: DataService, public navParams: NavParams, public teacherService: TeacherService) {

  }

  ionViewWillEnter() {
    this.user = this.ds.getUser();
    this.getCourseTeacherByTeacherId();
  }

  getCourseTeacherByTeacherId() {
    this.classesAssignedToTeacher = [];
    for (let classes of this.user['teacherForClasses']) {
      let datas = this.user['standardCourseMap'][classes.id];
      for (let data of datas) {
        this.classesAssignedToTeacher.push(
          {
            id: classes.id,
            standard: classes.grade,
            section: classes.section,
            description: data.description,
            masterSubject: data.masterSubject,
            course: data
          });
      }
    }

  }

  removeSelected() {
    this.classesAssignedToTeacher.filter((data) => {
      data.selected = false;
    });
  }


  openData(object) {
    if (!object.selected) {
      this.removeSelected();
      object.selected = !object.selected
    } else {
      this.removeSelected();
    }
  }

  openStudentsList(event, classId, classStandard, classSection, course, index) {
    if (index == 0) {
      this.navCtrl.push(StudentsListPage, {
        id: classId,
        standard: classStandard,
        section: classSection,
        course: course
      });
    } else if (index == 1) {
      this.navCtrl.push(TSyllabusPage, {
        course: course
      });
    }
    event.stopPropagation();
    // event.
  }
  ionViewDidLoad() {
    console.log('ionViewDidLoad TeacherClassesPage');
  }

}
