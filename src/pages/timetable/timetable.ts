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

@Component({
  selector: 'page-timetable',
  templateUrl: 'timetable.html',
})
export class TimetablePage {
  user;
  scdData;
  scdMappedData;
  weeks = ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'];
  currentIndex = 0;

  constructor(public navCtrl: NavController, public navParams: NavParams,
              private ds: DataService,
              private teacherService: TeacherService) {
    this.user = this.ds.getUser();

  }

    ionViewWillEnter() {
    this.teacherService.getScdByStandardId(this.user.standardId)
      .subscribe( (data) => {
        this.scdData = data;
        this.populateMappedData();
      }, (error) => {

      });

      if (moment().day() != 0) {
        this.changeIndex(moment().day() - 1);
      }
    }

  populateMappedData() {
    let map = new Map();
    for (let data of this.scdData) {
      if (map.has(data['dayOfWeek'])) {
        let array = map.get(data['dayOfWeek']);
        array.push(data);
        map.set(data['dayOfWeek'], array);
      } else {
        let someArray = [];
        someArray.push(data);
        map.set(data['dayOfWeek'], someArray);
      }
    }
    this.scdMappedData = map;
  }

  getStartTime(time) {
    return moment(time, 'HH:mm').format('hh:mm A');
  }

  getSlotTime(gsd) {
    return moment(gsd.start, 'HH:mm').format('hh:mm A') + ' - ' + moment(gsd.start, 'HH:mm').add(gsd.duration, 'minutes').format('hh:mm A');
  }



  ionViewDidLoad() {
    console.log('ionViewDidLoad AttendancePage');
  }

  changeIndex
  (i) {
    this.currentIndex = i;
    document.getElementsByClassName('subject')[0].parentElement.parentElement.scrollLeft = (document.getElementsByClassName('subject')[i] as HTMLElement).offsetLeft + (document.getElementsByClassName('subject')[i].clientWidth/2) - window.innerWidth/2;

  }

  swipeFunction(event) {
    if (this.currentIndex < 5 && event.direction === 2) {
      this.changeIndex(this.currentIndex + 1);
    } else if (this.currentIndex > 0 && event.direction === 4) {
      this.changeIndex(this.currentIndex - 1);
    }
    event.preventDefault();
    console.log(event.direction);


  }


}
