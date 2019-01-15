import {Component, ElementRef, ViewChild} from '@angular/core';
import { IonicPage, NavController, NavParams } from 'ionic-angular';
import * as moment from 'moment';
import {EventService} from "../../srvices/event.service";
import {DataService} from "../../srvices/data.service";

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
  dailyEvents: any;
  user;

  constructor(public navCtrl: NavController, public navParams: NavParams,
              private ds: DataService,
              private eventService: EventService) {
    this.selDate = new Date(this.currentDate.getTime() + (24 * 60 * 60 * 1000));
    console.log(this.selDate);
    this.user = this.ds.getUser();
  }

  ionViewDidLoad() {

  }


  ionViewWillEnter() {
    this.getUpcomingEvents();
  }

  onDaySelect(event) {
    this.currentDate = new Date(event.year + '-' + (event.month + 1) + '-' + event.date);
    this.selectedDate = moment(this.currentDate).format('dddd, MMMM Do YYYY');
    this.startOfWeek = moment(this.currentDate).startOf('week').toDate();
    this.getDailyEvent(this.currentDate);
  }

  segmentChanged($event) {
    console.log($event);
    if ($event.value === 'calendar') {
      this.getDailyEvent();
    } else {
      this.getUpcomingEvents();
      this.dailyEvents = null;
    }
  }

  /*toggleCalenderView(viewType) {
    this.viewType = viewType;
  }*/

  swipeFunction(event) {
    console.log(event.direction);
    if (this.viewType === 'upcoming' && event.direction === 2) {
      this.viewType = 'calendar';
      this.getDailyEvent();
    } else if (this.viewType === 'calendar' && event.direction === 4) {
      this.viewType = 'upcoming';
      this.getUpcomingEvents();
      this.dailyEvents = null;
    }
  }

  getUpcomingEvents() {
    if (this.user['loginType'] === 'Parent') {
      let todaysDate = new Date().toLocaleDateString('sv-SE');
      this.eventService.getAllUpcomingOnGivenDateForStudent(todaysDate, this.user['studentId'])
        .subscribe((data) => {
          this.populateUpcomingEvents(data);
        }, (error) => {

        });
    }
  }

  populateUpcomingEvents(datas) {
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

  getDailyEvent(date? ) {
    let todaysDate;
    if (!date) {
      todaysDate = new Date().toLocaleDateString('sv-SE');
    } else {
      todaysDate = date.toLocaleDateString('sv-SE');
    }
    if (this.user['loginType'] === 'Parent') {
      this.eventService.getAllEventsOnGivenDateForStudent(todaysDate, this.user['studentId'])
        .subscribe((data) => {
          this.dailyEvents = data;
        }, (error) => {

        });
    }
  }

}
