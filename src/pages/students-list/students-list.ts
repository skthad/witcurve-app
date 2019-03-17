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
  standard: any;
  section: any;
  constructor(public navCtrl: NavController, public navParams: NavParams, public teacherService: TeacherService) {
    this.classId = navParams.get('id');
    this.standard = navParams.get('standard');
    this.section = navParams.get('section');
    // get student list by class id
    this.teacherService.getStudentsByStandardId(this.classId).subscribe(
      (data) => {
        data.forEach(element => {
          this.studentListByClassId.push(
            {
              studentId: element.student.id,
              studentRoll: element.rollNo,
              studentFirstName: element.student.firstName,
              studentLastName: element.student.lastName,
              student: element.student
            }
          );
          this.studentListByClassId.sort((n1,n2) => parseInt(n1.studentRoll) - parseInt(n2.studentRoll));

        });
      });
  }

  studentProfile(student) {
    this.navCtrl.push(StudentProfilePage, { student: student });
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
