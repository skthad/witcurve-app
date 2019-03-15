import { TeacherService } from './../../srvices/teacher.service';
import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams } from 'ionic-angular';
import * as moment from 'moment';
import {EventService} from "../../srvices/event.service";
import {DataService} from "../../srvices/data.service";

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
  user;
  attendanceData;
  constructor(public navCtrl: NavController, public navParams: NavParams,
              private ds: DataService,
              private eventService: EventService,
              public teacherService: TeacherService) {
    this.studentData = this.navParams.get('student');
    this.user = this.ds.getUser();
    this.getStudentData();
    this.getAttendance();
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad StudentProfilePage studentID is -',this.studentId);
  }

  getAttendance() {
    this.eventService.getAttendamceForStudent(this.user['termStartDate'], moment().format('YYYY-MM-DD'), this.studentData.id)
      .subscribe( (data) => {
        this.attendanceData = data;
      }, (error) => {

      });
  }

  getStudentData() {
      console.log(this.studentData);
      this.studentName = `${ this.studentData.firstName } ${ this.studentData.middleName } ${ this.studentData.lastName }`;
      this.dateOfBirth = moment(this.studentData.dateOfBirth).format('D MMM YYYY');
      this.registeredMobileNumber = this.studentData.registeredMobileNumber;
      // this.email = this.studentData.user.email || this.email;
      this.address1 = this.studentData.address1;
      this.address1 = this.studentData.address2;
      this.city = this.studentData.city;
      if (this.studentData.email) {
        this.email = this.studentData.email;
      }

  }

  // ionViewWillEnter() {
  //   this.navCtrl.swipeBackEnabled = true;
  // }
}
