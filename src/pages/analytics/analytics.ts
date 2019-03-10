import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams } from 'ionic-angular';
import {DataService} from "../../srvices/data.service";
import {AnalyticsDetailsPage} from "../analytics-details/analytics-details";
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

  constructor(public navCtrl: NavController,
              private ds: DataService,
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
      this.classAvgArray[i] = [this.getMarks(), this.getMarks(), this.getMarks(), this.getMarks(), this.getMarks()];
      this.aggregateClassAvg[i] = Math.round((this.classAvgArray[i][0] + this.classAvgArray[i][1] + this.classAvgArray[i][2] + this.classAvgArray[i][3] + this.classAvgArray[i][4])/5);
      this.subjects.push(keys);
      i++;
    });
    for (let i = 0; i< 5; i++) {
      let drawableTable = new Array([]);
      drawableTable[0] = ['Subjects', 'Self' ,'SecAvg.', 'ClassAvg.'];
      for (let j = 0; j< this.subjects.length; j++) {
        drawableTable.push([this.subjects[j], this.examMarksArray[j][i], this.sectionAvgArray[j][i], this.classAvgArray[j][i]]);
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
      }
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
      if (map.has(teacher.course.masterSubject)) {
        let mapArray =  map.get(teacher.course.masterSubject);
        mapArray.push(teacher);
        map.set(teacher.course.masterSubject, mapArray)
      } else {
        let mapArray = [];
        mapArray.push(teacher);
        map.set(teacher.course.masterSubject, mapArray)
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


  goToDetailedAnalysis() {
    var i = 2;
    let subject = '';
    let count = 0;
    this.teacherMap.forEach((value, keys) => {
      if (count == i) {
        subject = keys;
      }
      count++;
    });

    this.navCtrl.push(AnalyticsDetailsPage, {
      examMarksArray: this.examMarksArray[i],
      sectionAvgArray: this.sectionAvgArray[i],
      classAvgArray: this.classAvgArray[i],
      subject: subject
    });
  }

  changeSubject(i) {

    this.currentActive = i;
    let subject = '';
    let count = 0;
    if (i > 0 ) {
      this.subject = this.subjects[i - 1]
      this.teacherMap.forEach((value, keys) => {
        if (count == i) {
          subject = keys;
        }
        count++;
      });
      this.populateColumnChartDataTest(this.examMarksArray[i-1], this.sectionAvgArray[i-1], this.classAvgArray[i-1]);
      this.populateColumnChartDataExams(this.examMarksArray[i-1], this.sectionAvgArray[i-1], this.classAvgArray[i-1]);

      this.populateLineChartDataTest(this.examMarksArray[i-1],  this.sectionAvgArray[i-1], this.classAvgArray[i-1]);
      this.populateLineChartDataExams(this.examMarksArray[i-1],  this.sectionAvgArray[i-1], this.classAvgArray[i-1]);
      /*
          this.navCtrl.push(AnalyticsDetailsPage, {
            examMarksArray: this.examMarksArray[i],
            sectionAvgArray: this.sectionAvgArray[i],
            classAvgArray: this.classAvgArray[i],
            subject: subject
          });*/
    }
  }


  populateColumnChartDataTest(examMarksArray,sectionAvgArray, classAvgArray ) {
    var i = 0;
    let drawableTable = new Array([]);
    drawableTable[0] = [this.subject, 'Self' ,'SecAvg.', 'ClassAvg.'];
    let p = 1;
    for (let i = 0; i< 5; i = i+ 2) {
      drawableTable.push(['Test ' + p , examMarksArray[i], sectionAvgArray[i], classAvgArray[i]]);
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
      drawableTable.push(['Exam ' + p , examMarksArray[i], sectionAvgArray[i], classAvgArray[i]]);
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
    drawableTable[0] = [this.subject, 'Self' ,'SecAvg.', 'ClassAvg.'];
    let p = 1;
    for (let i = 0; i< 5; i = i+ 2) {
      drawableTable.push(['Test ' + p , examMarksArray[i], sectionAvgArray[i], classAvgArray[i]]);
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
      drawableTable.push(['Exam ' + p , examMarksArray[i], sectionAvgArray[i], classAvgArray[i]]);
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
