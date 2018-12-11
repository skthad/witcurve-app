import { Component, ViewChild } from '@angular/core';
import {Platform, Tab, Tabs} from 'ionic-angular';
import { StatusBar } from '@ionic-native/status-bar';
import { SplashScreen } from '@ionic-native/splash-screen';

import {DashboardPage} from "../pages/dashboard/dashboard";
import { ProfilePage } from '../pages/profile/profile';
import { AttendancePage } from '../pages/attendance/attendance';
import { LeaveletterPage } from '../pages/leaveletter/leaveletter';
import {ParentMailPage} from "../pages/parent-mail/parent-mail";
import { TabsTeacherPage } from '../pages/tabs-teachers/tabs-teacher';
import {TabsPage} from "../pages/tabs/tabs";
import {GroupMessagesPage} from "../pages/parent-mail/group-messages/group-messages";
import {DirectMessagesPage} from "../pages/parent-mail/direct-messages/direct-messages";
import {SchoolMailService} from "../srvices/school-mail.service";
import {DataService} from "../srvices/data.service";
import { TProfilePage } from '../pages/t-profile/t-profile';

@Component({
  templateUrl: 'app.html'
})
export class MyApp {
  rootPage:any = DashboardPage;
  userName:string;
  classDetails:string;
  profilePage:any = ProfilePage;
  attendancePage:any = AttendancePage;
  schoolMailPage:any = ParentMailPage;
  leaveletterPage: any = LeaveletterPage;
  tProfilePage: any = TProfilePage;
  showSchoolToggle: boolean = false;

  messages = [{
    name: 'Direct Messages',
    notes: 0,
  },
    {
      name: 'Group Messages',
      notes: 0,
    },
    {
      name: 'Meeting Request',
      notes: 0,
    }
  ];
  mailInterval;
  @ViewChild('content') nav;

  constructor(platform: Platform, statusBar: StatusBar, splashScreen: SplashScreen,
              private dataService: DataService,
              private schoolMailService: SchoolMailService) {
    platform.ready().then(() => {
      // Okay, so the platform is ready and our plugins are available.
      // Here you can do any higher level native things you might need.
      statusBar.hide();
      splashScreen.hide();
    });

    this.userName = 'User Middle Name';
    this.classDetails = 'X-A';
    this.dataService.getMailInfo()
      .subscribe( (data) => {
        if (data) {
          this.startMailCounting();
        }
      })
  }

  startMailCounting() {
    if (this.mailInterval) {
      clearInterval(this.mailInterval);
      this.mailInterval = null;
    }
   this.mailInterval =
    setInterval( () => {
      this.schoolMailService.getInboxCount()
        .subscribe((data) => {
          console.log(data);
          this.messages[0].notes = data['PERSONAL'];
          if (data['SUBJECT_NOTE'] !== null) {
            this.messages[1].notes = data['SUBJECT_NOTE'];
          } else {
            this.messages[1].notes = 0;
          }
        }, (error) => {

        });
    }, 2000);
  }


  goToOtherPage(otherPage) {
    if (otherPage === 'schoolMailPage') {
      this.showSchoolToggle = !this.showSchoolToggle;
    } else {
      this.nav.push(otherPage);
    }
  }

  messageSelected(message) {

    switch (message.name) {
      case 'Direct Messages':
        this.nav.push(DirectMessagesPage);
        break;
      case 'Group Messages':
        this.nav.push(GroupMessagesPage);
        break;
      case 'Meeting Request':
        // this.navCtrl.push();
        break;
    }
  }
}
