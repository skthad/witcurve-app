import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams } from 'ionic-angular';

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
      'pieSliceText': 'value'
     },
  };
  constructor(public navCtrl: NavController, public navParams: NavParams) {
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad AttendancePage');
  }

}
