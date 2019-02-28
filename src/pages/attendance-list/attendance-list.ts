import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams, ViewController ,ModalController, LoadingController, ToastController} from 'ionic-angular';
import { TeacherService } from '../../srvices/teacher.service';
import moment  from 'moment';
import {DataService} from "../../srvices/data.service";

/**
 * Generated class for the AttendanceListPage page.
 *
 * See https://ionicframework.com/docs/components/#navigation for more info on
 * Ionic pages and navigation.
 */

@IonicPage()
@Component({
  selector: 'page-attendance-list',
  templateUrl: 'attendance-list.html',
})
export class AttendanceListPage {
  scdId: any;
  studentList = [];
  allPresent = false;
  finalAttendance: {}[];
  attendanceAvailable = true;
  date2: string;
  loading: any;
  attendanceData;
  standard;
  user;
  standardId;
  standardForClassTeacher=  [];

  constructor(
    public navCtrl: NavController, 
    public navParams: NavParams, 
    public viewCtrl: ViewController,
    public modalCtrl: ModalController, 
    public teacherService: TeacherService,
    public loadingCtrl: LoadingController,
    private ds: DataService,
    private toastCtrl: ToastController,
    ) {
    // this.loadingPage();
    // this.scdId = navParams.get('scdId');
    // this.scdId = 20;
    this.user = this.ds.getUser();
    this.getStandardForClassTeacher();
      // this.standard = this.navParams.get('standard');
    this.date2 = moment().format("YYYY-MM-DD");
    console.log(`selected scdId is ${this.scdId}`);

  }

  getStandardForClassTeacher() {
    let teacherForClasses = this.user['teacherForClasses'];
    for (let i = 0; i < teacherForClasses.length; i++) {
      if (teacherForClasses[i].classTeacherId === this.user['staffId']) {
        this.standardForClassTeacher.push(teacherForClasses[i]);
      }
    }
    if (this.standardForClassTeacher.length > 0 ) {
      this.getStudentsData(this.standardForClassTeacher[0]);
      this.standardId = this.standardForClassTeacher[0].id;
    }

  }

  changeClass() {
    for (let i = 0; i< this.standardForClassTeacher.length; i++) {
      if (this.standardId === this.standardForClassTeacher[i].id) {
        this.standard = this.standardForClassTeacher[i];
        this.getStudentsData(this.standardForClassTeacher[i]);
      }
    }
  }

  getStudentsData(standard) {
    this.standard = standard;
    this.teacherService.getStudentsByStandardId(standard.id).subscribe(
      (data) => {
        console.log(data);
        data.forEach(element => {
          this.studentList.push(
            {
              studentId: element.student.id,
              studentRoll: element.rollNo,
              studentFirstName: element.student.firstName,
              studentLastName: element.student.lastName,
              studentPresent: false
            }
          )
        });
        this.studentList.sort((n1,n2) => parseInt(n1.studentRoll) - parseInt(n2.studentRoll));
        this.getAttendance();
      }
    );
  }

  selectAllToggle() {
    if(this.allPresent) {
      this.studentList.forEach(student => {
        student.studentPresent = true;
      });
      this.allPresent = true;
    } else if(!this.allPresent) {
      this.studentList.forEach(student => {
        student.studentPresent = false;
      });
      this.allPresent = false;
    }
    console.log(this.studentList);
  }

  checkAll() {
    if(this.studentList.filter(this.checkIfPresent).length < this.studentList.length) {
      this.allPresent = false;
      console.log(' all present is false  --present count is ----', this.studentList.filter(this.checkIfPresent).length);
    } else if(this.studentList.filter(this.checkIfPresent).length === this.studentList.length) {
      this.allPresent = true;
      console.log(' all present is true  --present count is ----', this.studentList.filter(this.checkIfPresent).length);
    }
    console.log('checkall');
    console.log(this.studentList);
  }

  checkIfPresent(student) {
    return student.studentPresent === true;
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad AttendanceListPage');
  }

  getData(res) {
    let keysData = [];
    let returnData = [];
    if (res) {
      keysData = Object.keys(res).map((key) => res[key])
    }
    for (let keys of keysData) {
      for (let some of keys) {
        returnData.push(some);
      }
    }
    return returnData;
  }

  getClassForStudent(studentId) {
    for (let student of this.attendanceData) {
      if (student.studentId == studentId) {
        if (student.attendanceType === 'PRESENT') {
          return 'student-present';
        } else if (student.attendanceType === 'ABSENT') {
          return 'student-absent';
        } else if (student.attendanceType === 'HALF_DAY') {
          return 'student-present';
        }
      }
    }
    return 'student-no-data';

  }

  getAttendance() {

    this.teacherService.getAttendanceForAStandardOnADate(this.standard.id).subscribe((res)=>{
      console.log(res);
      let dataArray = this.getData(res);
      dataArray.length === 0 ? this.attendanceAvailable = false : this.attendanceAvailable = true;
      if(dataArray) {
        this.attendanceData = dataArray;
      }
      console.log(this.attendanceAvailable);
      // this.attendanceAvailable = false;
      if(this.attendanceAvailable) {
        this.attendanceData.forEach((student_a) => {
          this.studentList.forEach(student_b => {
            if(student_b.studentId === student_a.studentId) {
              student_b.studentPresent = student_a.present;
            }
          })
        })
      }
      console.log(this.studentList);
    });
  }

  submitAttendance() {
    this.finalAttendance = [];
    for (let student of this.studentList) {
      let attendance = {
        name: 'Attendance',
        description: null,
        type: 'ATTENDANCE',
        date: this.date2,
        eventStartTime: null,
        eventEndTime: null,
        studentId: student.studentId,
        standardId: this.standard.id,
        staffId: null,
        grade: null,
        // present: student.studentPresent,
        attendanceType: student.studentPresent ? 'PRESENT' : 'ABSENT',
        academicSessionId: null,
      }
      // if (student.studentPresent) {
        this.finalAttendance.push(attendance);
      // }
    }

    console.log(this.finalAttendance);
    this.teacherService.createAttendance(this.finalAttendance).subscribe((res) => {
      console.log('attendeance response', (res));
      this.presentToast();
    }, (error) => {
      console.log(error);
    });
  }

  presentToast() {
    let toast = this.toastCtrl.create({
      message: 'Attendance Submitted Successfully',
      duration: 1500,
      position: 'top'
    });
  
    toast.onDidDismiss(() => {
      console.log('Dismissed toast');
      this.navCtrl.pop();
    });
  
    toast.present();
  }

  loadingPage() {
    this.loading = this.loadingCtrl.create({
      content: 'Attendance already submitted for this class.'
    });

    this.loading.present();

    setTimeout(() => {
      this.navCtrl.pop();
    }, 2000);

    setTimeout(() => {
      this.loading.dismiss();
    }, 5000);
  }

}
