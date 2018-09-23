import {Component, ElementRef, ViewChild} from '@angular/core';
import { IonicPage, NavController, NavParams } from 'ionic-angular';
import * as moment from 'moment';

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

  constructor(public navCtrl: NavController, public navParams: NavParams) {
    this.selDate = new Date(this.currentDate.getTime() + (24 * 60 * 60 * 1000));
    console.log(this.selDate);
  }

  ionViewDidLoad() {

  }

  onDaySelect(event) {
    this.currentDate = new Date(event.year + '-' + (event.month + 1) + '-' + event.date);
    this.selectedDate = moment(this.currentDate).format('dddd, MMMM Do YYYY');
    this.startOfWeek = moment(this.currentDate).startOf('week').toDate();
  }

  segmentChanged($event) {
    console.log($event);
  }

  /*toggleCalenderView(viewType) {
    this.viewType = viewType;
  }*/

}
