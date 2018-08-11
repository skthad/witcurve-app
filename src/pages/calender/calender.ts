import { Component } from '@angular/core';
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
  templateUrl: 'calender.html',
})
export class CalenderPage {
  selectedDate = moment().format('dddd, MMMM Do YYYY');

  constructor(public navCtrl: NavController, public navParams: NavParams) {
  }

  ionViewDidLoad() {

  }

  onDaySelect(event) {
    console.log(event);
    let selectedDate = new Date(event.year + '-' + (event.month + 1) + '-' + event.date);
    this.selectedDate = moment(selectedDate).format('dddd, MMMM Do YYYY');
  }

}
