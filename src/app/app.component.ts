import { Component, ViewChild } from '@angular/core';
import { Platform } from 'ionic-angular';
import { StatusBar } from '@ionic-native/status-bar';
import { SplashScreen } from '@ionic-native/splash-screen';

import {DashboardPage} from "../pages/dashboard/dashboard";
import { ProfilePage } from '../pages/profile/profile';
import { AttendancePage } from '../pages/attendance/attendance';
import { LeaveletterPage } from '../pages/leaveletter/leaveletter';
import {ParentMailPage} from "../pages/parent-mail/parent-mail";
import { TabsTeacherPage } from '../pages/tabs-teachers/tabs-teacher';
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
  @ViewChild('content') nav;

  constructor(platform: Platform, statusBar: StatusBar, splashScreen: SplashScreen) {
    platform.ready().then(() => {
      // Okay, so the platform is ready and our plugins are available.
      // Here you can do any higher level native things you might need.
      statusBar.hide();
      splashScreen.hide();
    });

    this.userName = 'User Middle Name';
    this.classDetails = 'X-A'
  }

  goToOtherPage(otherPage) {
    this.nav.push(otherPage);
  }
}
