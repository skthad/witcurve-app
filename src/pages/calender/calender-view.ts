import {Component, ElementRef, ViewChild} from '@angular/core';
import {IonicPage, ModalController, NavController, NavParams} from 'ionic-angular';
import * as moment from 'moment';
import {EventService} from "../../srvices/event.service";
import {DataService} from "../../srvices/data.service";
import {Subject} from "rxjs";
import {forkJoin} from "rxjs/observable/forkJoin";
import {TestAssignmentModalPage} from "../modals/test-assignment-modal/test-assignment-modal";
import {CommonService} from "../../srvices/common.service";
import {CustomAnalyticsService} from "../../srvices/custom-analytics.service";

/**
 * Generated class for the CalenderPage page.
 *
 * See https://ionicframework.com/docs/components/#navigation for more info on
 * Ionic pages and navigation.
 */

@IonicPage()
@Component({
  selector: 'page-calender',
  templateUrl: 'calender-view.html',
})
export class CalenderPage {
  currentDate = new Date();
  selDate: any;
  selectedDate = moment(this.currentDate).format('dddd, MMMM Do YYYY');
  startOfWeek = moment(this.currentDate).startOf('week').toDate();
  viewType = "upcoming";
  upcomingEvents : any;
  upcomingEventsExams : any;
  dailyEvents: any;
  examEvents;
  user;
  monthsMap;
  monthsExamMap;
  monthsData;
  examsData;
  wait;
  monthEvent;
  date;
  badgeCount;
  constructor(public navCtrl: NavController, public navParams: NavParams,
              private ds: DataService,
              private commonService: CommonService,
              private caService: CustomAnalyticsService,
              private modalCtrl: ModalController,
              private eventService: EventService) {
    if (this.navParams.get('date')) {
      this.date = moment(this.navParams.get('date'));
      this.viewType = 'calendar';
      this.selectedDate = moment(this.date).format('dddd, MMMM Do YYYY');
    }

    this.selDate = new Date(this.currentDate.getTime() + (24 * 60 * 60 * 1000));
    console.log(this.selDate);
    this.user = this.ds.getUser();
    this.getData();
    this.ds.getUserObject()
      .subscribe( (data) => {
        this.user = data;
        this.getData();
      });
  }

  getData() {
      if (this.user && this.user.unreadCount) {
        this.badgeCount = this.user.unreadCount.PERSONAL + this.user.unreadCount.MEETING_REQUEST + this.user.unreadCount.BOARD_ADMIN;
      }
  }

  ionViewDidLoad() {

  }

  ionViewDidEnter() {
    this.caService.trackView('Calendar');
  }


  ionViewWillEnter() {
    this.getUpcomingEvents();
    if (this.date) {
      this.getTodaysData(this.date)
    } else {
      this.getDailyEvent(this.currentDate);
    }
  }


  onDaySelect(event) {
    this.currentDate = new Date(event.year,event.month , event.date);
    this.selectedDate = moment(this.currentDate).format('dddd, MMMM Do YYYY');
    this.startOfWeek = moment(this.currentDate).startOf('week').toDate();
    this.getDailyEvent(this.currentDate);
  }

  onMonthSelect(event) {
    console.log(event);
    this.monthEvent = event;
    this.getMonthsData(event.year, event.month);

  }

  segmentChanged($event) {
    console.log($event);
    if ($event.value === 'calendar') {
      this.getDailyEvent();
    } else {
      this.getUpcomingEvents();
      this.dailyEvents = null;
      this.examEvents = null;
    }
  }

  /*toggleCalenderView(viewType) {
    this.viewType = viewType;
  }*/

  swipeFunction(event) {
    console.log(event.direction);
    if (this.viewType === 'upcoming' && event.direction === 2) {
      this.viewType = 'calendar';
    } else if (this.viewType === 'calendar' && event.direction === 4) {
      this.viewType = 'upcoming';
    }
  }

  getUpcomingEvents() {
    if (this.user['loginType'] === 'Parent') {
      let todaysDate = new Date().toLocaleDateString('sv-SE');
      forkJoin(
        this.eventService.getAllUpcomingOnGivenDateForStudent(todaysDate, this.user['studentId']),
        this.eventService.getUpcomingExamCourseDetailsForStudent(this.user['studentId'], todaysDate)
      ).subscribe( ([res1, res2]) => {
        this.populateUpcomingEvents(res1);
        this.upcomingEventsExams = res2;
      }, (error) => {

      });
      /*this.eventService.getAllUpcomingOnGivenDateForStudent(todaysDate, this.user['studentId'])
        .subscribe((data) => {
          this.populateUpcomingEvents(data);
        }, (error) => {

        });*/
    }
  }

  populateUpcomingEvents(datas) {
    datas = this.commonService.getPopulatedHoliday(datas);
    let map = new Map();
    for (let data of datas) {
      if (map.has(data['date'])) {
        let array = map.get(data['date']);
        array.push(data);
        map.set(data['date'], array);
      } else {
        let someArray = [];
        someArray.push(data);
        map.set(data['date'], someArray);
      }
    }

    this.upcomingEvents = map;
  }

  getMapValues() {
    return Array.from(this.upcomingEvents.entries());
  }

  getTodaysData(date) {
    this.wait = true;
    this.dailyEvents = null;
    let todaysDate = moment(date).format('YYYY-MM-DD');
    let month = parseInt(todaysDate.split('-')[1]) - 1;
    let year = parseInt(todaysDate.split('-')[0]);
    this.monthEvent = {
      year: year,
      month: month
    };
    this.getMonthsData(year, month, todaysDate);
  }

  getDailyEvent(date? ) {
    let todaysDate;
    if (!date) {
      this.getTodaysData(new Date());
    } else {
      todaysDate = moment(date).format('YYYY-MM-DD');
      if (this.monthEvent &&  (((parseInt(todaysDate.split('-')[1]) - 1 != this.monthEvent.month)) || (parseInt(todaysDate.split('-')[0])  != this.monthEvent.year))) {
        this.getTodaysData(date);
      } else
      if (this.monthsMap) {
        this.dailyEvents = this.monthsMap.get(todaysDate);
        this.examEvents = this.monthsExamMap.get(todaysDate);
      }  else {
        this.wait = true;
        let timer = setInterval( () => {
          if (this.monthsMap) {
            this.wait = false;
            this.dailyEvents = this.monthsMap.get(todaysDate);
            this.examEvents = this.monthsExamMap.get(todaysDate);
            clearInterval(timer);
          }
        }, 100);
      }

    }
  }

  getMonthsData(year, month, todayDate?) {
    month++;
    this.monthsMap = null;
    forkJoin(
      this.eventService.getAllEventsOnGivenMonthForStudent(this.user['studentId'] , month, year),
      this.eventService.getExamCourseDetailsOnAMonthForStudent(this.user['studentId'], month, year)
    ).subscribe( ([res1, res2]) => {
      this.monthsData = res1;
      this.wait = false;
      this.populateMonthsData(res1, todayDate);
      this.populateMonthsExam(res2, todayDate);
    }, (error) => {
      this.wait = false;

    });
  }

  populateMonthsExam(datas, todayDate?) {


    let mapByExam = new Map();
    for (let data of datas) {
      if (mapByExam.has(data.gsd.examId)) {
        var arrays = mapByExam.get(data.gsd.examId);
        arrays.push(data);
        mapByExam.set(data.gsd.examId, arrays)

      } else {
        var array = [];
        array.push(data);
        mapByExam.set(data.gsd.examId, array);
      }
    }

    let mapByExamAndDate = new Map();
    mapByExam.forEach( (value, keys) => {
      var array = value;
      for (let data of array) {
        mapByExamAndDate.set(data.date, array);
      }
    });


    this.monthsExamMap = mapByExamAndDate;
    this.ds.setMonthsExamData(this.monthsExamMap);
    if (todayDate) {
      this.examEvents = this.monthsExamMap.get(todayDate);
    }
  }


  populateMonthsData(datas, todayDate?) {
    let map = new Map();
    datas = this.commonService.getPopulatedHoliday(datas);
    for (let data of datas) {
      if (!this.showInCalendar(data)) {
        continue;
      }
      if (map.has(data['date'])) {
        let array = map.get(data['date']);
        array.push(data);
        map.set(data['date'], array);
      } else {
        let someArray = [];
        someArray.push(data);
        map.set(data['date'], someArray);
      }
    }
    this.monthsMap = map;
    this.ds.setMonthsData(this.monthsMap);
    if (todayDate) {
      this.dailyEvents = this.monthsMap.get(todayDate);
    }
  }

  getExamTime(event) {
    return moment(event.gsd.start, 'hhmm').format('hh:mm A');

  }

  getEventColor(event, classType) {
    let defaultClass = '';
    switch (event.type) {
      case 'TEST':
        defaultClass =  'test-';
        break;
      case 'PERIODIC_TEST':
        defaultClass = 'test-';
        break;
      case 'ASSIGNMENT':
        defaultClass = 'test-';
        break;
      case 'HOLIDAY':
        defaultClass = 'holiday-';
        break;
      case 'SCHOOL_EVENT':
        defaultClass = 'holiday-';
        break;
    }
    return defaultClass + classType;

  }

  getEventType(event) {
    let eventDescription = '';
    switch (event.type) {
      case 'TEST':
        eventDescription =  'TEST';
        break;
      case 'PERIODIC_TEST':
        eventDescription =  'WEEKLY TEST';
        break;
      case 'ASSIGNMENT':
        eventDescription = 'ASSIGN.';
        break;
      case 'HOLIDAY':
        eventDescription = 'HOLIDAY';
        break;
      case 'SCHOOL_EVENT':
        eventDescription = 'EVENT';
        break;
    }
    return eventDescription;
  }

  getEventHeader(event) {
    let eventHeader;
    switch (event.type) {
      case 'TEST':
        eventHeader =  event.scd.courseTeacher.course.displayName;
        break;
      case 'PERIODIC_TEST':
        eventHeader =  event.name;
        if (event.course && event.course.displayName) {
          eventHeader += ', ' + event.course.displayName
        }
        break;
      case 'ASSIGNMENT':
        eventHeader = event.courseTeacher.course.displayName;
        break;
      case 'HOLIDAY':
        eventHeader = event.name;
        break;
      case 'SCHOOL_EVENT':
        eventHeader = '';
        if (event.grade) {
          eventHeader += event.grade + ', '
        }
        eventHeader += event.name;
        break;
    }
    return eventHeader;
  }

  showInCalendar(event) {
    if (event.type === 'TEST' || event.type === 'ASSIGNMENT' || event.type === 'HOLIDAY' || event.type === 'SCHOOL_EVENT'  || event.type == 'PERIODIC_TEST') {
      return true;
    }
    return false;
  }
  showModalExam(event) {

    let modal = this.modalCtrl.create(TestAssignmentModalPage, {
      data: event,
      exam: true
    });
    modal.present();
  }

  showModal(event) {

    let modal = this.modalCtrl.create(TestAssignmentModalPage, {
      data: event
    });
    if (event.type === 'TEST' || event.type === 'ASSIGNMENT' || event.type === 'PERIODIC_TEST') {
      modal.present();
    }
  }


}
