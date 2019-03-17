import { Subject } from 'rxjs/Subject';
import { TeacherService } from './../../srvices/teacher.service';
import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams } from 'ionic-angular';
import { StudentsListPage } from '../students-list/students-list';
import {DataService} from "../../srvices/data.service";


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
})
export class TeacherClassesPage {
user;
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
            courseId: data.id
          });
      }
    }

  }


  openStudentsList(classId, classStandard, classSection, courseId) {
    this.navCtrl.push(StudentsListPage, {id: classId, standard: classStandard, section: classSection, courseId: courseId});
  }
  ionViewDidLoad() {
    console.log('ionViewDidLoad TeacherClassesPage');
  }

}
