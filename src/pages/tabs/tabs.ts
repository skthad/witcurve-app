import { Component } from '@angular/core';

import { HomePage } from '../home/home';
import {CalenderPage} from "../calender/calender-view";
import {SubjectsPage} from "../subjects/subjects";
import {NoticeBoardPage} from "../notice-board/notice-board";
import {AnalyticsPage} from "../analytics/analytics";
import {DataService} from "../../srvices/data.service";
import {AlertController, NavController, NavParams} from "ionic-angular";
import {PaymentsPage} from "../payments/payments";
import * as moment from "moment";
import {environment} from "../../environments/environment";
import {qR} from "@angular/core/src/render3";
import {DirectMessagesPage} from "../parent-mail/direct-messages/direct-messages";
import {GroupMessagesPage} from "../parent-mail/group-messages/group-messages";
import {MeetingRequestPage} from "../parent-mail/meeting-request/meeting-request";
import {LeaveletterPage} from "../leaveletter/leaveletter";
import {TMeetingRequestsPage} from "../t-meeting-requests/t-meeting-requests";
import {AttendancePage} from "../attendance/attendance";

@Component({
  templateUrl: 'tabs.html'
})
export class TabsPage {

  tab1Root = HomePage;
  tab2Root = CalenderPage;
  tab3Root = AnalyticsPage;
  tab4Root = SubjectsPage;
  tab5Root = NoticeBoardPage;
  enabled = true;
  tabbar: any;
  id;
  myId;
  date;
  courseId;
  private onClickChangeCallback: () => void;
  alertOpen;
  constructor(private ds: DataService,
              private alertCtrl: AlertController,
              private navParams: NavParams,
              private navCtrl: NavController) {
    if (navParams.get('id') || ((navParams.get('id') === 0 ))) {
      this.id = navParams.get('id');
      if (this.id > 4) {
        this.myId = this.id;
        this.id = 0;
      }
      if (this.navParams.get('date')) {
        this.date = this.navParams.get('date');
      }
      if (this.navParams.get('courseId')) {
        this.courseId = this.navParams.get('courseId');
      }
      // alert(this.date);
    }
    this.ds.getUserObject().subscribe( (data) => {
      this.getData(data);
    });
    if (this.ds.getUser()) {
      let data = this.ds.getUser();
      this.getData(data);
    }
    // if ()
  }

  showValidityError() {

  }

  getData(data) {
    if (!data.student) {
      this.enabled = false;
      return
    }
    if ((data['subscriptionModel'] == 'STUDENT') && ((data.student.subscriptionEndDate && (moment().subtract(1, 'd') > moment(data.student.subscriptionEndDate))) || (!data.student.subscriptionEndDate))) {
      this.enabled = false;
    } else {
      this.enabled = true;
    }
    let endDate = data.student.subscriptionEndDate;
    if ((data['subscriptionModel'] == 'STUDENT') && ((endDate && (moment().subtract(1, 'd') > moment(endDate).subtract(5, 'd'))))) {
      let firstDate = moment().subtract(1, 'd');
      let secondDate = moment(endDate);
      let diff = secondDate.diff(firstDate, 'days');
      let unit = ' days ';
      if (diff  == 0) {
        diff = secondDate.diff(firstDate, 'hours');
        unit = ' hours ';
      }
      if (diff  == 0) {
        diff = secondDate.diff(firstDate, 'minutes');
        unit = ' minutes ';
      }
      if (diff < 0) {
        return
      }
      let alert = this.alertCtrl.create({
        title: diff +  unit + 'left.',
        message: 'Extend your subscription to get live updates about your pupil',
        enableBackdropDismiss: false, // <- Here! :)
        buttons: [{
          text: 'Later'
        }, {
          text: 'Now',
          handler: () => {
            this.navCtrl.push(PaymentsPage);
          }
        }
        ]
      });
      if (!this.alertOpen) {
        this.alertOpen = true;
        alert.present();
      }

      alert.onWillDismiss( () => {
        // this.alertOpen = false;
      });
    } else {
      // this.enabled = true;

    }

  }
  showToast() {
    if (!this.enabled) {
      setTimeout( () => {
        this.onClickChangeCallback = () => this.onClick();
        document.querySelectorAll('.tabbar.show-tabbar')[0].addEventListener("click", this.onClickChangeCallback, true);
      }, 0);
    }
  }
  ionViewDidEnter() {
    this.showToast();
  }


  ionViewDidLoad() {
    if (this.myId) {
      switch (this.myId) {
        case 5:
          this.navCtrl.push(DirectMessagesPage);
          break;
        case 6:
          this.navCtrl.push(GroupMessagesPage);
          break;
        case 7:
          this.navCtrl.push(TMeetingRequestsPage);
          break;
        case 8:
          this.navCtrl.push(DirectMessagesPage, {
            isAdminMsg: true
          });
          break;
        case 9:
          this.navCtrl.push(LeaveletterPage);
              break;
        case 10:
          this.navCtrl.push(AttendancePage);
          break;
      }
    }
  }

  ionViewWillLeave() {
    document.querySelectorAll('.tabbar.show-tabbar')[0].removeEventListener('click', this.onClickChangeCallback, true);
    // this.tabbar.removeEventListener('click', this.onClick(this));
  }

  onClick() {
    this.ds.presentToast('Subscription expired');
    setTimeout(() => {
      this.navCtrl.push(PaymentsPage);
    }, 1500);
  }



}
