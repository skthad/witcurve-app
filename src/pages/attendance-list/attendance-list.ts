import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams, ViewController ,ModalController, LoadingController, ToastController} from 'ionic-angular';
import { TeacherService } from '../../srvices/teacher.service';
import moment  from 'moment';
import {DataService} from "../../srvices/data.service";
import {forkJoin} from "rxjs/observable/forkJoin";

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
  dateToday: Date;
  showDate: Date;
  wait = false;
  viewType = 'all';
  absent = false;
  isClicked = false;
  isToday = true;
  isEdit = false;
  isHolidayDate = false;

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
    this.showDate = new Date();
    this.getStandardForClassTeacher();
    this.dateToday = new Date();

      // this.standard = this.navParams.get('standard');
    this.date2 = moment().format("YYYY-MM-DD");
    console.log(`selected scdId is ${this.scdId}`);
    this.isHolidayDate = this.isHoliday(this.showDate);

  }
  segmentChanged($event) {
    if ($event.value === 'absent') {
      this.absent = true;
    } else {
      this.absent = false;
    }
  }

  swipeFunction(event) {
    console.log(event.direction);
    if (this.viewType === 'all' && event.direction === 2) {
      this.viewType = 'absent';
    } else if (this.viewType === 'absent' && event.direction === 4) {
      this.viewType = 'all';
    }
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
  isHoliday(i) {
    for (let day of this.user['holidayList']) {
      if (moment(i).format('YYYY-MM-DD') === day.date || moment(i).day() == 0) {
        return true;
      }
    }
    return false;
  }

  back() {
    if (this.wait) {
      return
    }
    if (!this.standard) {
      return
    }
    this.isEdit = false;
    this.showDate = new Date(this.showDate.getFullYear(), this.showDate.getMonth(), this.showDate.getDate() - 1);
    if (moment(this.showDate).format('dd-MM-yyyy') == moment(this.dateToday).format('dd-MM-yyyy')) {
      this.isToday = true;
    } else {
      this.isToday = false;
    }
    this.isHolidayDate = this.isHoliday(this.showDate);
    if (!this.isHolidayDate) {
      this.getAttendance();
    }
  }

  forward() {
    if (this.wait) {
      return
    }
    if (!this.standard) {
      return
    }
    this.isEdit = false;
    if (moment(this.showDate).format('YYYY-MM-DD') !== moment(this.dateToday).format('YYYY-MM-DD')) {
      this.showDate = new Date(this.showDate.getFullYear(), this.showDate.getMonth(), this.showDate.getDate() + 1);
      if (moment(this.showDate).format('dd-MM-yyyy') == moment(this.dateToday).format('dd-MM-yyyy')) {
        this.isToday = true;
      } else {
        this.isToday = false;
      }
      this.isHolidayDate = this.isHoliday(this.showDate);
      if (!this.isHolidayDate) {
        this.getAttendance();
      }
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
    this.wait  = true;
    let date = this.showDate.toLocaleDateString('sv-SE');
    this.standard = standard;
    forkJoin(this.teacherService.getStudentsByStandardId(standard.id),
      this.teacherService.getAttendanceForAStandardOnADate(this.standard.id, date)
      ).subscribe( ([data, res2]) => {
        this.wait = false;
      data.forEach(element => {
        this.studentList.push(
          {
            studentId: element.student.id,
            studentRoll: element.rollNo,
            studentFirstName: element.student.firstName,
            studentLastName: element.student.lastName,
            studentPresent: 'PRESENT'
          }
        )
      });
      this.studentList.sort((n1,n2) => parseInt(n1.studentRoll) - parseInt(n2.studentRoll));
      this.populateAttendance(res2);
    }, (error) => {
        this.wait = false;

    });
  }



  checkIfPresent(student) {
    return student.studentPresent === true;
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad AttendanceListPage');
  }

  populateAttendance(res) {
    let date = this.showDate.toLocaleDateString('sv-SE');
    let dataArray = Object.keys(res).map((key) => res[key]);
    dataArray.length === 0 ? this.attendanceAvailable = false : this.attendanceAvailable = true;
    if (date !== this.date2) {
      // this.attendanceAvailable = true;
    }
    this.attendanceData = res;
    if (this.attendanceAvailable) {
      this.studentList.forEach((student) => {
        if (this.attendanceData[student.studentId] && this.attendanceData[student.studentId].length > 0) {
          student.studentPresent = this.attendanceData[student.studentId][0].attendanceType;
        } else {
          student.studentPresent = 'NO_DATA';
        }
      });
    } else {
      this.studentList.forEach((student) => {
        student.studentPresent = 'PRESENT';
      });
    }
  }

  getClassForStudent(studentId) {
    if(this.attendanceData && this.attendanceData[studentId] && this.attendanceData[studentId][0]) {
      if (this.attendanceData[studentId][0].attendanceType === 'PRESENT') {
        return 'student-present';
      } else if (this.attendanceData[studentId][0].attendanceType === 'ABSENT') {
        return 'student-absent';
      } else if (this.attendanceData[studentId][0].attendanceType === 'HALF_DAY') {
        return 'student-present';
      }
    }
    return 'student-no-data';
  }

  getAttendance() {
  let date = this.showDate.toLocaleDateString('sv-SE');
  this.wait = true;
    this.teacherService.getAttendanceForAStandardOnADate(this.standard.id, date).subscribe((res)=>{
       this.populateAttendance(res);
       this.wait = false;
    }, (error) => {
      this.wait = false;
    });
  }

  submitAttendance() {
    this.isClicked = true;
    this.finalAttendance = [];
    for (let student of this.studentList) {
      let attendance = {
        name: 'Attendance',
        description: null,
        type: 'ATTENDANCE',
        date: this.showDate.toLocaleDateString('sv-SE'),
        eventStartTime: null,
        eventEndTime: null,
        studentId: student.studentId,
        standardId: this.standard.id,
        staffId: null,
        grade: null,
        // present: student.studentPresent,
        attendanceType: student.studentPresent,
        academicSessionId: null,
      };
      // if (student.studentPresent) {
        this.finalAttendance.push(attendance);
      // }
    }

    console.log(this.finalAttendance);
    this.teacherService.createAttendance(this.finalAttendance, this.user['schoolInfoId']).subscribe((res) => {
      this.isClicked = false;
      console.log('attendeance response', (res));
      this.presentToast('Attendance Submitted Successfully');
    }, (error) => {
      this.isClicked = false;
      console.log(error);
    });
  }

  editAttendance() {
    for (let student of this.studentList) {
      if (student.studentPresent == 'NO_DATA') {
        this.ds.presentToast('Select attendance of all student');
        return
      }
    }
    let newAttendance = [];
    this.finalAttendance = [];
    for (let student of this.studentList) {
      if (this.attendanceData[student.studentId] && this.attendanceData[student.studentId].length > 0) {
        let attendance = {
          name: 'Attendance',
          description: null,
          type: 'ATTENDANCE',
          date: this.showDate.toLocaleDateString('sv-SE'),
          eventStartTime: null,
          eventEndTime: null,
          studentId: student.studentId,
          standardId: this.standard.id,
          staffId: null,
          grade: null,
          id: this.attendanceData[student.studentId][0].id,
          // present: student.studentPresent,
          attendanceType: student.studentPresent,
          academicSessionId: null,
        };
        this.finalAttendance.push(attendance);
      } else {
        let attendance = {
          name: 'Attendance',
          description: null,
          type: 'ATTENDANCE',
          date: this.showDate.toLocaleDateString('sv-SE'),
          eventStartTime: null,
          eventEndTime: null,
          studentId: student.studentId,
          standardId: this.standard.id,
          staffId: null,
          grade: null,
          // present: student.studentPresent,
          attendanceType: student.studentPresent,
          academicSessionId: null,
        };
        newAttendance.push(attendance);
      }
      // if (student.studentPresent) {
      // }
    }

    console.log(this.finalAttendance);
    this.isClicked = true;
    this.teacherService.updateAttendance(this.finalAttendance, this.user['schoolInfoId']).subscribe((res) => {
      this.isClicked = false;
      console.log('attendeance response', (res));
      this.presentToast('Attendance edited Successfully');
    }, (error) => {
      this.isClicked = false;
      console.log(error);
    });
    this.teacherService.createAttendance(newAttendance, this.user['schoolInfoId']).subscribe((res) => {
      this.isClicked = false;
      console.log('attendeance response', (res));
      // this.presentToast('Attendance Submitted Successfully');
    }, (error) => {
      this.isClicked = false;
      console.log(error);
    });
  }

  presentToast(message) {
    let toast = this.toastCtrl.create({
      message: message,
      duration: 1500,
      position: 'top'
    });
    toast.present();
    this.navCtrl.pop();

  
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

  enableEdit() {
    this.attendanceAvailable = !this.attendanceAvailable;
    this.isEdit = true;
  }

}
