import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams } from 'ionic-angular';
import {DataService} from "../../srvices/data.service";
import {EventService} from "../../srvices/event.service";
import {SchoolMailService} from "../../srvices/school-mail.service";
import {Constants} from "../../environments/constants";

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
  studentName = 'Mahendra';
  month = 'September';
  totalNumberOfDays = 30;
  holidays = 8;
  workingDays = 22;
  absentDays = 2;
  classesAttended = this.workingDays - this.absentDays;
  selectedMonthData = {
    'days':[
      {
        'date': 'Monday, 1',
        'attendance': true,
        'leaveStatus': false
      },
      {
        'date': 'Tuesday, 2',
        'attendance': false,
        'leaveStatus': false
      },
      {
        'date': 'Wednesday, 3',
        'attendance': true,
        'leaveStatus': false
      }
    ]
  };
  pieChartDatas =[];
  pieChartData = {
    chartType: 'PieChart',
    dataTable: [
      ['Day', 'Count'],
      ['Holidays', this.holidays],
      ['Working Days', this.workingDays],
      ['Absent Days', this.absentDays]
    ],
    options: {
      width: '100%',
      'pieSliceText': 'value',
     },
  };
  user;
  myDate;
  minDate;
  maxDate;
  monthValues;
  termStartDate;
  workingDaysCount  = [];
  attendanceData = [];
  networkCount = 0;
  leavesNetworkCount = 0;
  attendanceNetworkCount = 0;
  monthPresentCount = [];
  monthsValue = [];
  yearsValue = [];
  daysInMonthCount  =[];
  monthNames = ["January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December" ];
  holidayCount=  [];
  leaveCount = [];
  showContent = [];

  constructor(public navCtrl: NavController, public navParams: NavParams,
              private ds: DataService,
              private schoolMailService: SchoolMailService,
              private eventService: EventService) {
    this.myDate = new Date();
    this.maxDate =this.getMaxDate();
    this.minDate = this.getMinDate();
    this.user = this.ds.getUser();


  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad AttendancePage');
  }

  ionViewWillEnter() {
    this.getAttendanceData();
    this.setTermStartDateValues();
  }

  setTermStartDateValues() {
    this.getPreviousMonthsAttendanceData();
  }

  getPreviousMonthsAttendanceData() {
    let currentMonth = this.myDate.getMonth();
    let currentYear = this.myDate.getFullYear();
    currentMonth -= 1;
    while ( currentMonth >=0 && currentMonth !== this.termStartDate.getMonth() ) {
      let fromDate = new Date(currentYear, currentMonth, 1);
       let toDate = new Date(currentYear, currentMonth + 1, 0);
       this.monthsValue.push(this.monthNames[fromDate.getMonth()]);
      this.yearsValue.push(currentYear);
      this.daysInMonthCount.push(Math.floor((Date.UTC(toDate.getFullYear(), toDate.getMonth(), toDate.getDate()) - Date.UTC(fromDate.getFullYear(), fromDate.getMonth(), fromDate.getDate()) ) /(1000 * 60 * 60 * 24)) + 1);
      this.getAttendanceData(fromDate, toDate);
      currentMonth -= 1;
    }
    if (currentMonth === -1) {
      currentMonth = 11;
      currentYear -= 1;
      while (currentMonth !== this.termStartDate.getMonth())  {
        let fromDate = new Date(currentYear, currentMonth, 1);
        let toDate = new Date(currentYear, currentMonth + 1, 0);
        if (fromDate < this.termStartDate) {
          return
        }
        this.monthsValue.push(this.monthNames[fromDate.getMonth()]);
        this.yearsValue.push(currentYear);
        this.daysInMonthCount.push(Math.floor((Date.UTC(toDate.getFullYear(), toDate.getMonth(), toDate.getDate()) - Date.UTC(fromDate.getFullYear(), fromDate.getMonth(), fromDate.getDate()) ) /(1000 * 60 * 60 * 24)) + 1);
        this.getAttendanceData(fromDate, toDate);
        currentMonth -= 1;
      }
    }
    let fromDate = this.termStartDate;//todo
    fromDate = new Date(this.termStartDate.getFullYear(), this.termStartDate.getMonth(), this.termStartDate.getDate());
    let toDate = new Date(currentYear, currentMonth + 1, 0);
    if (fromDate < this.termStartDate) {
      return
    }
    this.monthsValue.push(this.monthNames[fromDate.getMonth()]);
    this.yearsValue.push(currentYear);
    this.daysInMonthCount.push(Math.floor((Date.UTC(toDate.getFullYear(), toDate.getMonth(), toDate.getDate()) - Date.UTC(fromDate.getFullYear(), fromDate.getMonth(), fromDate.getDate()) ) /(1000 * 60 * 60 * 24)) + 1);
    this.getAttendanceData(fromDate, toDate);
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

  getAttendanceData(fromDate? , toDate?) {
    if (!fromDate || !toDate) {
      let date = new Date();
      let month = date.getMonth();
      let year= date.getFullYear();
      let day = date.getDate();
      fromDate = new Date(year, month, 1);
      toDate = new Date(year, month, day);
      let dates = this.user.termStartDate.split('-');
      this.termStartDate = new Date(dates[0], dates[1] - 1, dates[2]);
      if (this.termStartDate > fromDate) {
        fromDate = this.termStartDate;
      }
      this.monthsValue.push(this.monthNames[fromDate.getMonth()]);
      this.yearsValue.push(year);
      this.daysInMonthCount.push(Math.floor((Date.UTC(toDate.getFullYear(), toDate.getMonth(), toDate.getDate()) - Date.UTC(fromDate.getFullYear(), fromDate.getMonth(), fromDate.getDate()) ) /(1000 * 60 * 60 * 24)) + 1);
    }

    if (fromDate < this.termStartDate) {
      return
    }
    fromDate = new Date(fromDate).toLocaleDateString('sv-SE');
    toDate = new Date(toDate).toLocaleDateString('sv-SE');
    this.networkCount ++;
    this.eventService.getAttendamceForStudent(fromDate, toDate, this.user['studentId'] )
      .subscribe( (data) => {
        this.attendanceData.push(data);
        this.attendanceNetworkCount++;
        this.populateDate();
      }, (error) => {
        this.attendanceNetworkCount++;
      });
    this.schoolMailService.getLeaveCount(fromDate, toDate, this.user['schoolInfoId'])
      .subscribe( (data) => {
        this.workingDaysCount.push(data);
        this.leavesNetworkCount++;
        this.populateDate();
      }, (error) => {
        this.leavesNetworkCount++;
      })
  }

  populateDate() {
    if (this.networkCount === this.attendanceNetworkCount && this.networkCount === this.leavesNetworkCount) {
      for ( let i = 0; i < this.attendanceData.length; i++) {
        let present = 0;
        for ( let j = 0; j < this.attendanceData[i][this.user['studentId']].length; j++) {
          if (this.attendanceData[i][this.user['studentId']][j].attendanceType === 'PRESENT'){
            present += Constants.PRESENT;
          }
           else if (this.attendanceData[i][this.user['studentId']][j].attendanceType === 'HALF_DAY') {
             present += Constants.HALF_DAY
           }
        }
        this.monthPresentCount.push(present);
      }
      this.getHolidaysCount();
    }
  }

  getHolidaysCount() {
    for (let i= 0; i < this.monthPresentCount.length; i++) {
        this.holidayCount.push(this.daysInMonthCount[i] - this.workingDaysCount[i]);
        this.leaveCount.push(this.workingDaysCount[i] - this.monthPresentCount[i]);
        this.showContent.push(false);
       let pieChartData = {
        chartType: 'PieChart',
        dataTable: [
          ['Day', 'Count'],
          ['Holidays', this.holidayCount[i]],
          ['Present', this.monthPresentCount[i]],
          ['Absent', this.leaveCount[i]]
        ],
        options: {
          width: '100%',
          'pieSliceText': 'value',
          backgroundColor: '#efefef'
        },
      };
       this.pieChartDatas.push(pieChartData);
    }
    this.showContent[0] = true;
  }

  attendanceMonthChanged() {
    let dateStrings  = this.myDate.split('-');



   console.log(this.myDate);
   let fromDate = new Date(dateStrings[0], dateStrings[1], 1);

   if (this.myDate <= this.maxDate ) {
     console.log(true);
   }
   let toDate = new Date(dateStrings[0], dateStrings[1], 1);
  }

  getMonthsData(i): string {
    return this.monthsValue[i] + ' ' + this.yearsValue[i];
  }

  getPresentData(i): string {
    return this.monthPresentCount[i] + '/' + this.workingDaysCount[i] + ' present';
  }

  toggleMonthView(i) {
    this.showContent[i] = !this.showContent[i];
  }

}
