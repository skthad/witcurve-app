import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams } from 'ionic-angular';
import {DataService} from "../../srvices/data.service";
import {EventService} from "../../srvices/event.service";
import {SchoolMailService} from "../../srvices/school-mail.service";
import {Constants} from "../../environments/constants";
import * as moment from 'moment';
import {TeacherService} from "../../srvices/teacher.service";
import {AttendanceDetailsPage} from "../attendance-details/attendance-details";

/**
 * Generated class for the AttendancePage page.
 *
 * See https://ionicframework.com/docs/components/#navigation for more info on
 * Ionic pages and navigation.
 */

@IonicPage()
@Component({
  selector: 'page-attendance',
  templateUrl: 'attendance.html',
})
export class AttendancePage {
  completeData;
  user;
  myDate;
  termStartDate;
  daysInMonthCount  =[];
  holidayCount=  [];
  showContent = [];
  dateRangeArray = [];
  presentArray;
  absentArray;
  fromDate;
  toDate;
  studentId;
  showArrow = true;

  constructor(public navCtrl: NavController, public navParams: NavParams,
              private ds: DataService,
              private teacherService: TeacherService,
              private schoolMailService: SchoolMailService,
              private eventService: EventService) {
    this.myDate = new Date();
    this.user = this.ds.getUser();
    if (this.navParams.get('studentId')) {
      this.studentId = this.navParams.get('studentId');
      this.showArrow = false;
    }


  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad AttendancePage');
  }

  ionViewWillEnter() {
    this.getCompleteAttendance();
  }

  getCompleteAttendance() {
    // fromDate = new Date(year, month, 1);
    let toDate = new Date().toLocaleDateString('sv-SE');
    let dates = this.user.termStartDate.split('-');
    this.termStartDate = new Date(dates[0], dates[1] - 1, dates[2]);
    let fromDate = this.termStartDate.toLocaleDateString('sv-SE');
    this.fromDate = fromDate;
    this.toDate = toDate;
    if (this.user.loginType === 'Parent' || this.studentId) {
      this.attendanceForStudent(fromDate, toDate);
    } else {
      this.attendanceForTeacher(fromDate, toDate);
    }

    this.calculateHolidays(fromDate, toDate);
  }
  attendanceForTeacher(fromDate, toDate) {
    this.teacherService.getAttendanceForStaff(fromDate, toDate, this.user['staffId'])
      .subscribe( (data) => {
        this.completeData = data[this.user['staffId']];
        this.calculateAttendance();
      }, (error) => {

      });
  }

  attendanceForStudent(fromDate, toDate) {
    if (!this.studentId)  {
      this.studentId = this.user['studentId'];
    }
    this.eventService.getAttendamceForStudent(fromDate, toDate, this.studentId)
      .subscribe( (data) => {
        this.completeData = data[this.studentId];
        this.calculateAttendance();
      }, (error) => {

      });
  }


  calculateAttendance() {
    this.presentArray = new Array(this.dateRangeArray.length);
    this.absentArray = new Array(this.dateRangeArray.length);
    for (let j = 0; j< this.dateRangeArray.length; j++) {
      let present = 0;
      let absent = 0;
      for ( let i = 0 ; i< this.completeData.length; i++) {
        let dataDateMonth = moment(this.completeData[i].date).month();
        let monthDate = moment(this.dateRangeArray[j]).month();
        if (dataDateMonth == monthDate) {
          if (this.completeData[i].attendanceType === 'PRESENT') {
            present += Constants.PRESENT;
          } else if (this.completeData[i].attendanceType === 'HALF_DAY')  {
            present += Constants.HALF_DAY;
          } else if (this.completeData[i].attendanceType === 'ABSENT') {
            present += Constants.ABSENT;
            absent += Constants.PRESENT;
          }
        }
      }
      this.presentArray[j] = present;
      this.absentArray[j] = absent;
      this.showContent[0] = true;
    }
  }

  isHoliday(i) {
    for (let day of this.user['holidayList']) {
      if (moment(i).format('YYYY-MM-DD') === day.date) {
        return true;
      }
    }
    return false;
  }

  calculateHolidays(fromDate, toDate) {
    let dateRange = this.dateRange(fromDate, toDate);
    this.dateRangeArray = dateRange;
    if (dateRange.length === 1) {
      var dateStart = moment(fromDate);
      var dateEnd = moment(toDate);
      this.populateData(dateStart, dateEnd);
    } else {
      var dateStart = moment(fromDate);
      let endDate = moment(dateStart).endOf('month');
      this.populateData(dateStart, endDate);
      for (let p = 1; p < dateRange.length - 1; p++) {
        dateStart = moment(dateRange[p]);
        endDate = moment(dateStart).endOf('month');
        this.populateData(dateStart, endDate);
      }
      dateStart = moment(dateRange[dateRange.length - 1]);
      endDate = moment(toDate);
      this.populateData(dateStart, endDate);
    }
  }

  populateData(dateStart, dateEnd) {
    let holidays = 0;
    let days = 0;
    for (let i = dateStart; i <=dateEnd; i=i.add(1, 'd')) {
      days++;
      if (i.day() === 0 || this.isHoliday(i)) {
        holidays++;
      }
    }
    this.daysInMonthCount.push(days);
    this.holidayCount.push(holidays);
  }



  dateRange(startDate, endDate) {
    var start      = startDate.split('-');
    var end        = endDate.split('-');
    var startYear  = parseInt(start[0]);
    var endYear    = parseInt(end[0]);
    var dates      = [];

    for(var i = startYear; i <= endYear; i++) {
      var endMonth = i != endYear ? 11 : parseInt(end[1]) - 1;
      var startMon = i === startYear ? parseInt(start[1])-1 : 0;
      for(var j = startMon; j <= endMonth; j = j > 12 ? j % 12 || 11 : j+1) {
        var month = j+1;
        var displayMonth = month < 10 ? '0'+month : month;
        dates.push([i, displayMonth, '01'].join('-'));
      }
    }
    return dates;
  }

  getMaxDate() {
    let todayTime = new Date();
    let month = todayTime .getMonth() + 1;
    let day = todayTime .getDate();
    let year = todayTime .getFullYear();
    return year + "-" + (month < 10 ? ('0'+ month) : month) + "-" + (day < 10 ? ('0'+ day) : day);
  }

  getMinDate() {
    let todayTime = new Date();
    let month = todayTime .getMonth() + 1;
    let year = todayTime .getFullYear();
    if (month < 4) {
      year -= 1;
    }
    return year + "-04-01";
  }




  getMonthsData(i): string {
    let some = this.dateRangeArray.length- 1- i;
    return moment(this.dateRangeArray[some]).format('MMMM') + ' ' + moment(this.dateRangeArray[some]).format('YYYY');
  }

  getWorkingDaysCount(i) {
    let some = this.dateRangeArray.length- 1- i;
    return (this.daysInMonthCount[some] - this.holidayCount[some]);
  }

  getPresentCount(i) {
    let some = this.dateRangeArray.length- 1- i;
    return this.presentArray[some];
  }

  getAbsentCount(i) {
    let some = this.dateRangeArray.length- 1- i;
    return this.absentArray[some];
  }

  getHolidayCount(i) {
    let some = this.dateRangeArray.length- 1- i;
    return (this.holidayCount[some]);
  }
  getPresentData(i): string {
    let some = this.dateRangeArray.length- 1- i;
    return this.presentArray[some] + '/' + (this.daysInMonthCount[some] - this.holidayCount[some]) + ' present';
  }

  toggleMonthView(i) {
    this.showContent[i] = !this.showContent[i];
  }

  openDetailedAttendance(i) {
    if (!this.showArrow) {
      return
    }
    let some = this.dateRangeArray.length- 1- i;
    this.navCtrl.push(AttendanceDetailsPage, {
      dateRange: this.dateRangeArray[some],
      completeData: this.completeData,
      fromDate: this.fromDate,
      toDate: this.toDate,
      length: this.dateRangeArray.length,
      index: some
    });
  }

}
