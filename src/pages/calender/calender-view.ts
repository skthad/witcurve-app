import {Component, ElementRef, ViewChild} from '@angular/core';
import { IonicPage, NavController, NavParams } from 'ionic-angular';
import * as moment from 'moment';
import {EventService} from "../../srvices/event.service";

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

  constructor(public navCtrl: NavController, public navParams: NavParams,
              private eventService: EventService) {
    this.selDate = new Date(this.currentDate.getTime() + (24 * 60 * 60 * 1000));
    console.log(this.selDate);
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
    }
  }

  /*toggleCalenderView(viewType) {
    this.viewType = viewType;
  }*/

  swipe(event) {
    console.log(event.direction);
    if (event.direction === 2) {

    }
  }

  getUpcomingEvents() {
    let todaysDate = new Date().toLocaleDateString();
    this.eventService.getAllUpcomingOnGivenDateForStudent(todaysDate)
      .subscribe( (data) => {
        this.populateUpcomingEvents(data);
      }, (error) => {

      } );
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
      todaysDate = new Date().toLocaleDateString();
    } else {
      todaysDate = date.toLocaleDateString();
    }

    this.eventService.getAllEventsOnGivenDateForStudent(todaysDate)
      .subscribe((data) => {
        this.dailyEvents = data;
      }, (error) => {

      });
  }

}
