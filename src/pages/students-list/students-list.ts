import { TeacherService } from './../../srvices/teacher.service';
import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams } from 'ionic-angular';
import { StudentProfilePage } from '../student-profile/student-profile';

/**
 * Generated class for the StudentsListPage page.
 *
 * See https://ionicframework.com/docs/components/#navigation for more info on
 * Ionic pages and navigation.
 */

@IonicPage()
@Component({
  selector: 'page-students-list',
  templateUrl: 'students-list.html',
})
export class StudentsListPage {
  classId: number;
  studentListByClassId: any;
  standard: any;
  section: any;
  course;
  courseId;
  constructor(public navCtrl: NavController, public navParams: NavParams, public teacherService: TeacherService) {
    this.classId = navParams.get('id');
    this.standard = navParams.get('standard');
    this.section = navParams.get('section');
    this.course = this.navParams.get('course');
    this.courseId = this.course.id;
    // get student list by class id
    this.teacherService.getStudentsByStandardIdAndCourseId(this.classId, this.courseId).subscribe(
      (data) => {
        this.studentListByClassId = data;
        this.studentListByClassId.sort((n1,n2) => parseInt(n1.rollNo) - parseInt(n2.rollNo));
      }, (error) => {
        this.studentListByClassId = [];
      });
  }

  studentProfile(studentObject) {
    this.navCtrl.push(StudentProfilePage, {
      studentObject: studentObject,
      course: this.course
    });
  }

  // ionViewWillEnter() {
  //   this.navCtrl.swipeBackEnabled = true;
  // }

  ionViewDidLoad() {
    console.log('ionViewDidLoad StudentsListPage is-', this.classId);
  }
  
  arrayOne(n: number): any[] {
    return Array(n);
  }

}
