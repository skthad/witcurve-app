import { Component } from '@angular/core';
import {TeachersHomepagePage} from "../teachers-homepage/teachers-homepage";
import { TeacherClassesPage } from '../teacher-classes/teacher-classes';
import { TeacherMailHomePage } from '../teacher-mail-home/teacher-mail-home';
import { TNoticeBoardPage } from '../t-notice-board/t-notice-board';
import { TCalendarPage } from '../t-calandar/t-calendar';
import {NavController, NavParams} from "ionic-angular";
import {TPersonalMesssagePage} from "../t-personal-messsage/t-personal-messsage";
import {DirectMessagesPage} from "../parent-mail/direct-messages/direct-messages";
import {TMbAnnouncementsPage} from "../t-mb-announcements/t-mb-announcements";
import {TMeetingRequestsPage} from "../t-meeting-requests/t-meeting-requests";
import {LeaveletterPage} from "../leaveletter/leaveletter";
import {AttendancePage} from "../attendance/attendance";
import {el} from "@angular/platform-browser/testing/src/browser_util";
import {DataService} from "../../srvices/data.service";

@Component({
  templateUrl: 'tabs-teacher.html',
  selector: 'page-tabs-teacher'
})
export class TabsTeacherPage {

  tab1Root = TeachersHomepagePage;
  tab2Root = TCalendarPage;
  tab3Root = TeacherMailHomePage;
  tab4Root = TeacherClassesPage;
  tab5Root = TNoticeBoardPage;
  id;
  myId;
  date;
  user;
  myCount;
  constructor(private navParams: NavParams,
              private navCtrl: NavController,
              private ds: DataService,) {
    this.user = this.ds.getUser();
    this.getUnreadCount();
    this.ds.getUserObject()
      .subscribe( (data) => {
        this.user = data;
        this.getUnreadCount();
      });
    if (navParams.get('id')) {
      this.id = this.navParams.get('id');
      if (this.id > 4) {
        this.myId = this.id;
        this.id  = 2;
      }
      if (navParams.get('date')) {
        this.date = navParams.get('date');
      }
    }

  }

  getUnreadCount() {
    if (this.user  && this.user.unreadCount) {
      this.myCount = this.user.unreadCount.PERSONAL + this.user.unreadCount.MEETING_REQUEST + this.user.unreadCount.SUBJECT_NOTE + this.user.unreadCount.BOARD_ADMIN;
    } else {
    }
  }

  ionViewDidLoad() {
    if (this.myId > 4) {
      switch (this.myId) {
        case 5:
          this.navCtrl.push(TPersonalMesssagePage);
          break;
        case 6:
          this.navCtrl.push(TMbAnnouncementsPage);
          break;
        case 7:
          this.navCtrl.push(TMeetingRequestsPage);
          break;
        case 8:
          this.navCtrl.push(TPersonalMesssagePage, {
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

    // this.setDot();
  }

  setDot() {
    let element;
    for (let i = 0; i < 1000; i++) {
      element = document.getElementById('tab-t' + i + '-2');
      if (element) {
        break;
      }
    }
    // var para = document.createElement("span");
    // var node = document.createTextNode("");
    // para.className = "blip";
    // para.appendChild(node);
    // element.appendChild(para);

  }


}
