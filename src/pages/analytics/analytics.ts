import { Component } from '@angular/core';
import {IonicPage, LoadingController, NavController, NavParams} from 'ionic-angular';
import {DataService} from "../../srvices/data.service";
import {MarksService} from "../../srvices/marks.service";
import {CommonService} from "../../srvices/common.service";
import {CustomAnalyticsService} from "../../srvices/custom-analytics.service";
/**
 * Generated class for the AnalyticsPage page.
 *
 * See https://ionicframework.com/docs/components/#navigation for more info on
 * Ionic pages and navigation.
 */

@IonicPage()
@Component({
  selector: 'page-analytics',
  templateUrl: 'analytics.html',
})
export class AnalyticsPage {
  columnChart = {
    chartType: 'ColumnChart',
    dataTable: [
      ['Country', 'Performance', 'Profits'],
      ['Germany', 700, 1200],
      ['USA', 300, 600],
      ['Brazil', 400, 500],
      ['Canada', 500, 1000],
      ['France', 600, 1100],
      ['RU', 800, 1000]
    ],
    options: {title: 'Countries'}
  };
  columnCharts = [];
  examMarksArray = new Array([]);
  aggregateMarksArray = [];
  sectionAvgArray = new Array([]);
  classAvgArray = new Array([]);
  aggregateSectionAvg = [];
  aggregateClassAvg = [];
  user;
  teachersList;
  teacherMap;
  minPercentage = 50;
  differencePercentage = 50;
  currentActive = 0;
 subjects =  ["Drawing", "Telugu", "Maths", "Hindi", "English"];
 subject;

  columnChartExam;
  columnChartTest;
  viewType = 'columnChart';
  columnLineChartTest;
  columnLineChartExam;
  badgeCount;
  reportsArray;
  marksMap;
  subjectsArray;
  constructor(public navCtrl: NavController,
              private ds: DataService,
              private caService: CustomAnalyticsService,
              private commonService: CommonService,
              private marksService: MarksService,
              private loadingCtrl: LoadingController,
              public navParams: NavParams) {
    this.user = this.ds.getUser();
    this.teachersList = this.user.studentCourses;
    this.populateTeacher();


    this.populateColumnChartData();


    /*this.columnChart = {
      chartType: 'ColumnChart',
      dataTable: [
        ['Country', 'Performance', 'Profits', 'some'],
        ['Germany', 700, 1200, 10],
        ['USA', 300, 600, 15],
        ['Brazil', 400, 500, 20],
        ['Canada', 500, 1000, 16],
        ['France', 600, 1100, 15],
        ['RU', 800, 1000, 14]
      ],
      options: {title: 'Countries'}
    };*/
    this.getData();
    this.ds.getUserObject()
      .subscribe( (data) => {
        this.user = data;
        this.getData();
      });
    this.getReportsArray();
  }

  getAnalyticsMarks() {
    this.marksService.getAnalyticsMarks(this.user['studentId'])
      .subscribe((data) => {
        this.formatData(data['exams']);
      }, (error) => {

      });
  }

  formatData(examData) {
    this.marksMap = new Map();
    for (let i = 0; i< examData.length; i++) {
      for (let j = 0; j< examData[i]['courseMarks'].length; j++) {
        if (examData[i]['courseMarks'][j]['marks'] == null) {
          continue;
        }
        if (this.marksMap.has(examData[i]['courseMarks'][j]['subjectName'])) {
          let myArray = this.marksMap.get(examData[i]['courseMarks'][j]['subjectName']);
          examData[i]['courseMarks'][j]['examName'] = examData[i]['examName'];
          myArray.push(examData[i]['courseMarks'][j]);
          this.marksMap.set(examData[i]['courseMarks'][j]['subjectName'], myArray);
        } else {
          let myArray = [];
          examData[i]['courseMarks'][j]['examName'] = examData[i]['examName'];
          myArray.push(examData[i]['courseMarks'][j]);
          this.marksMap.set(examData[i]['courseMarks'][j]['subjectName'], myArray);
        }

      }
    }
    this.subjectsArray = [];
    let i = 0;
    this.marksMap.forEach((value, keys) => {
      this.subjectsArray.push(keys);
      if (i == this.currentActive) {
        this.changeSubject(keys, i);
      }
      i++;
    });
  }


  getReportsArray() {
    this.marksService.getStudentReportsByStudentId(this.user['studentId'])
      .subscribe( (data) => {
        this.reportsArray =  data;
      }, (error) => {
        this.reportsArray = [];
      });
  }

  downloadReport(attachmentId, fileName?) {

    let loader = this.loadingCtrl.create({content: 'Downloading Report Card',
      spinner: 'crescent'
    });
    loader.present();
    this.marksService.downloadAttachmentById(attachmentId)
      .subscribe( (data) => {
        this.commonService.openPDF(data, loader, fileName);
      }, (error) => {
        loader.dismiss();
      });
  }

  ionViewWillEnter() {
    this.getAnalyticsMarks();
    this.getReportsArray();
  }

  getData() {
    if (this.user && this.user.unreadCount) {
      this.badgeCount = this.user.unreadCount.PERSONAL + this.user.unreadCount.MEETING_REQUEST + this.user.unreadCount.BOARD_ADMIN;
    }
  }
  populateColumnChartData() {
    this.examMarksArray = new Array([]);
    var i = 0;
    this.subjects = [];
    this.teacherMap.forEach((value, keys) => {
      this.examMarksArray[i] = [this.getMarks(), this.getMarks(), this.getMarks(), this.getMarks(), this.getMarks()];
      this.aggregateMarksArray[i] = Math.round((this.examMarksArray[i][0] + this.examMarksArray[i][1] + this.examMarksArray[i][2] + this.examMarksArray[i][3] + this.examMarksArray[i][4]) / 5);
      this.sectionAvgArray[i] = [this.getMarks(), this.getMarks(), this.getMarks(), this.getMarks(), this.getMarks()];
      this.aggregateSectionAvg[i] = Math.round((this.sectionAvgArray[i][0] + this.sectionAvgArray[i][1] + this.sectionAvgArray[i][2] + this.sectionAvgArray[i][3] + this.sectionAvgArray[i][4])/5);
      this.classAvgArray[i] = [ this.getMarks(), this.getMarks()];
      this.aggregateClassAvg[i] = Math.round((this.classAvgArray[i][0] + this.classAvgArray[i][1] )/2);
      this.subjects.push(keys);
      i++;
    });
    for (let i = 0; i< 5; i++) {
      let drawableTable = new Array([]);
      if (i%2 == 0) {
        drawableTable[0] = ['Subjects', 'Self' ,'SecAvg.'];
      } else {
        drawableTable[0] = ['Subjects', 'Self' ,'SecAvg.', 'ClassAvg.'];
      }
      for (let j = 0; j< this.subjects.length; j++) {
        if (i%2 == 0){
          drawableTable.push([this.subjects[j], this.examMarksArray[j][i], this.sectionAvgArray[j][i]]);
        } else {
          drawableTable.push([this.subjects[j], this.examMarksArray[j][i], this.sectionAvgArray[j][i], this.classAvgArray[j][Math.floor(i/2)]]);

        }
      }
      let title;
      if (i%2 == 0){
        title = 'Test ' + ((i/2)+1);
      } else {
        title = 'Exam ' +  (Math.floor(i/2)+1);
      }

      let options =  {
        title: title,
        // hAxis: {title: 'Subjects',
        hAxis: {title: 'Subjects'},
        vAxis: {title: 'Percentage', minValue: 0, maxValue: 100},
        legend: {
          position: 'top',
        }
      };
      let columnChart = {
        chartType: 'ColumnChart',
        dataTable: drawableTable,
        options: options
      };
      this.columnCharts.push(columnChart);
    }


    /*this.;*/


  }

  getMarks() {
    return Math.floor(Math.random() * this.differencePercentage) + this.minPercentage +1;
  }

  populateTeacher() {
    let map = new Map();
    for (let teacher of this.teachersList) {
      if (map.has(teacher.course.displayName)) {
        let mapArray =  map.get(teacher.course.displayName);
        mapArray.push(teacher);
        map.set(teacher.course.displayName, mapArray)
      } else {
        let mapArray = [];
        mapArray.push(teacher);
        map.set(teacher.course.displayName, mapArray)
      }
    }

    this.teacherMap = map;
  }

  getMapEnteries() {
    return Array.from(this.teacherMap.entries());
  }



  ionViewDidLoad() {
    console.log('ionViewDidLoad AnalyticsPage');
  }

  ionViewDidEnter() {
    this.caService.trackView('Analytics');
  }

  getValidMarks(marks) {
    return  marks.toFixed(2);
  }


  changeSubject(subjectToShow, i) {
    this.currentActive = i;
    let marksArray = this.marksMap.get(subjectToShow);
    let drawableTable = new Array([]);
    drawableTable[0] = [subjectToShow, 'Self' ,'SecAvg.', 'ClassAvg.'];
    for (let i = 0; i< marksArray.length; i++) {
      drawableTable.push([marksArray[i]['examName'] , marksArray[i]['marks'], marksArray[i]['sectionAvg'], marksArray[i]['classAvg']]);
    }
    let options =  {
      title: 'Students Performance',
      hAxis: {title: subjectToShow},
      vAxis: {title: 'Percentage', minValue: 0, maxValue: 100},
      legend: {
        position: 'top',
      }
    };
    this.columnChartExam = {
      chartType: 'ColumnChart',
      dataTable: drawableTable,
      options: options
    };
  }


  populateColumnChartDataTest(examMarksArray,sectionAvgArray, classAvgArray ) {
    var i = 0;
    let drawableTable = new Array([]);
    drawableTable[0] = [this.subject, 'Self' ,'SecAvg.'];
    let p = 1;
    for (let i = 0; i< 5; i = i+ 2) {
      drawableTable.push(['Test ' + p , examMarksArray[i], sectionAvgArray[i]]);
      p++;
    }
    let options =  {
      title: 'Students Performance',
      hAxis: {title: this.subject},
      vAxis: {title: 'Percentage', minValue: 0, maxValue: 100},
      legend: {
        position: 'top',
      }
    };
    this.columnChartTest = {
      chartType: 'ColumnChart',
      dataTable: drawableTable,
      options: options
    };
  }

  populateColumnChartDataExams(examMarksArray, sectionAvgArray , classAvgArray) {
    var i = 0;
    let drawableTable = new Array([]);
    drawableTable[0] = [this.subject, 'Self' ,'SecAvg.', 'ClassAvg.'];
    let p = 1;
    for (let i = 1; i< 5; i = i+ 2) {
      drawableTable.push(['Exam ' + p , examMarksArray[i], sectionAvgArray[i], classAvgArray[p-1]]);
      p++;
    }
    let options =  {
      title: 'Students Performance',
      hAxis: {title: this.subject},
      vAxis: {title: 'Percentage', minValue: 0, maxValue: 100},
      legend: {
        position: 'top',
      }
    };
    this.columnChartExam = {
      chartType: 'ColumnChart',
      dataTable: drawableTable,
      options: options
    };
  }

  populateLineChartDataTest(examMarksArray, sectionAvgArray , classAvgArray ) {
    var i = 0;
    let drawableTable = new Array([]);
    drawableTable[0] = [this.subject, 'Self' ,'SecAvg.'];
    let p = 1;
    for (let i = 0; i< 5; i = i+ 2) {
      drawableTable.push(['Test ' + p , examMarksArray[i], sectionAvgArray[i]]);
      p++;
    }
    let options =  {
      title: 'Students Performance',
      hAxis: {title: this.subject},
      vAxis: {title: 'Percentage', minValue: 0, maxValue: 100},
      legend: {
        position: 'top',
      }
    };
    this.columnLineChartTest = {
      chartType: 'LineChart',
      dataTable: drawableTable,
      options: options
    };
  }

  populateLineChartDataExams(examMarksArray, sectionAvgArray , classAvgArray) {
    var i = 0;
    let drawableTable = new Array([]);
    drawableTable[0] = [this.subject, 'Self' ,'SecAvg.', 'ClassAvg.'];
    let p = 1;
    for (let i = 1; i< 5; i = i+ 2) {
      drawableTable.push(['Exam ' + p , examMarksArray[i], sectionAvgArray[i], classAvgArray[p-1]]);
      p++;
    }
    let options =  {
      title: 'Students Performance',
      hAxis: {title: this.subject},
      vAxis: {title: 'Percentage', minValue: 0, maxValue: 100},
      legend: {
        position: 'top',
      }
    };
    this.columnLineChartExam = {
      chartType: 'LineChart',
      dataTable: drawableTable,
      options: options
    };
  }

}
