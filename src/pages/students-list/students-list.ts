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
  studentListByClassId = [];
  constructor(public navCtrl: NavController, public navParams: NavParams, public teacherService: TeacherService) {
    this.classId = navParams.get('id');
    // get student list by class id
    this.teacherService.getStudentsByStandardId(this.classId).subscribe(
      (data) => {
          data.forEach(element => {
            this.studentListByClassId.push(
              {
                studentId: element.id,
                studentRoll: element.rollNo,
                studentFirstName: element.student.firstName,
                studentLastName: element.student.lastName
              }
            )
          });
      });
  }

  studentProfile(studentId) {
    this.navCtrl.push(StudentProfilePage, {studentId: studentId});
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad StudentsListPage is-',this.classId);
  }

}
