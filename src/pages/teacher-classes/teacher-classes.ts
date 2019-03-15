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
    this.teacherService.getCourseTeacherByTeacherId(this.user['staffId'], this.user['termId']).subscribe(
      (data) => {
        console.log(data[0].standard.grade, data[0].standard.section, data);
        this.classesAssignedToTeacher = [];
        data.forEach(element => {
          this.classesAssignedToTeacher.push(
            {
              id: element.standard.id,
              standard: element.standard.grade,
              standardObject: element.standard,
              section: element.standard.section,
              subject: element.course.courseName,
              description: element.course.description,
              masterSubject: element.course.masterSubject
            }
          )
        });
        console.log(this.classesAssignedToTeacher);
      });
  }


  openStudentsList(classId, classStandard, classSection) {
    this.navCtrl.push(StudentsListPage, {id: classId, standard: classStandard, section: classSection});
  }
  ionViewDidLoad() {
    console.log('ionViewDidLoad TeacherClassesPage');
  }

}
