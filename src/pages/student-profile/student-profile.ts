import { TeacherService } from './../../srvices/teacher.service';
import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams } from 'ionic-angular';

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
  constructor(public navCtrl: NavController, public navParams: NavParams, public teacherService: TeacherService) {
    this.studentId = this.navParams.get('studentId');
    this.getStudentData(this.studentId);
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad StudentProfilePage studentID is -',this.studentId);
  }

  getStudentData(id) {
    this.teacherService.getStudentDetails(id).subscribe((res)=> {
      this.studentData = res;
      console.log(this.studentData);
      this.studentName = `${ this.studentData.firstName } ${ this.studentData.middleName } ${ this.studentData.lastName }`;
      this.dateOfBirth = this.studentData.dateOfBirth;
      this.registeredMobileNumber = this.studentData.registeredMobileNumber;
      // this.email = this.studentData.user.email || this.email;
      this.address1 = this.studentData.address1;
      this.address1 = this.studentData.address2;
      this.city = this.studentData.city;

    })
  }

  // ionViewWillEnter() {
  //   this.navCtrl.swipeBackEnabled = true;
  // }
}
