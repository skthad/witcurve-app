import { Component, ViewChild } from '@angular/core';
import {MenuController, ModalController, Platform, Tab, Tabs} from 'ionic-angular';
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
import {ScreenOrientation} from "@ionic-native/screen-orientation";
import {MeetingRequestPage} from "../pages/parent-mail/meeting-request/meeting-request";
import { TApplyLeavePage } from '../pages/t-apply-leave/t-apply-leave';
import {Storage} from "@ionic/storage";
import {SelectRolePage} from "../pages/select-role/select-role";
import {AttendanceListPage} from "../pages/attendance-list/attendance-list";
import {TMeetingRequestsPage} from "../pages/t-meeting-requests/t-meeting-requests";
import {SwitchUserPage} from "../pages/modals/switch-user/switch-user";
import {HomePage} from "../pages/home/home";
import {FeedbackFormPage} from "../pages/feedback-form/feedback-form";
import {PaymentsPage} from "../pages/payments/payments";
import {TermsAndConditionPage} from "../pages/terms-and-condition/terms-and-condition";
import {Keyboard} from "@ionic-native/keyboard/ngx";
import * as moment from "moment";
import {PrivacyPolicyPage} from "../pages/privacy-policy/privacy-policy";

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
  paymentPage = PaymentsPage;
  legalPage = TermsAndConditionPage;
  adminMailPage = DirectMessagesPage;
  leaveletterPage: any = LeaveletterPage;
  tApplyLeavePage: any = LeaveletterPage;
  tProfilePage: any = TProfilePage;
  tStudentsAttendance: any = AttendanceListPage;
  teachersAttendance: any = AttendancePage;
  showSchoolToggle: boolean = false;
  adminMsgUnreadCount;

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
  userId;
  user;
  availableUserArray;
  usersArray;
  standardForClassTeacher;
  @ViewChild('content') nav;
  showSplash = true;
  enabled = true;

  constructor(  statusBar: StatusBar, splashScreen: SplashScreen,
              private dataService: DataService,
              private screenOrientation: ScreenOrientation,
              private storage: Storage,
              private keyboard: Keyboard,
              private platform: Platform,
              private modalCtrl: ModalController,
              private menuCtrl: MenuController,
              private schoolMailService: SchoolMailService) {
    splashScreen.hide();
    platform.ready().then(() => {
      // Okay, so the platform is ready and our plugins are available.
      // Here you can do any higher level native things you might need.
      statusBar.hide();
      // splashScreen.hide();
      setTimeout( () => {
        this.showSplash = false;
      }, 3000);


      if (platform.is('android')) {
        this.screenOrientation.lock(this.screenOrientation.ORIENTATIONS.PORTRAIT);
      }
    });
    this.availableUserArray = this.dataService.getSavedUsersForSwitching();
    this.dataService.getSavedUsersAtMainComponent().subscribe( (data) => {
      this.availableUserArray = data;
    });

    this.dataService.getUserObject().subscribe( (data) => {
      this.setUserDetails(data);
    });
    if (this.dataService.getUser()) {
      let data = this.dataService.getUser();
      this.setUserDetails(data);
    }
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
  }

  parentMenuOpened() {
    this.getMailCounts();
  }

  setKeyboardProperty() {
    /*try {

      if (this.platform.is('ios') || this.platform.is('android')) {
        let
          appEl = <HTMLElement>(document.getElementsByTagName('ION-APP')[0]),
          appElHeight = appEl.clientHeight;
        this.keyboard.disableScroll(true);

        window.addEventListener('native.keyboardshow', (e) => {
          appEl.style.height = (appElHeight - (<any>e).keyboardHeight) + 'px';
        });

        window.addEventListener('native.keyboardhide', () => {
          appEl.style.height = '100%';
        });
      }
    } catch (e) {
      this.setKeyboardProperty();
    }*/
  }

  setUserDetails(data) {
    this.user = data;
    this.userName = this.user['firstName'];
    if (this.user['middleName']) {
      this.userName += ' ' + this.user['middleName'];
    }
    if (this.user['lastName']) {
      this.userName += ' ' + this.user['lastName'];
    }
    this.classDetails = this.user['grade'] + '-' + this.user['section'];
    if (this.user['loginType'] == 'Teacher') {
      this.getStandardForClassTeacher();
    } else {
      this.getData(data)
    }
  }

  getStandardForClassTeacher() {
    let teacherForClasses  = this.user['teacherForClasses'];
    this.standardForClassTeacher = [];
    for(let i= 0 ; i< teacherForClasses.length; i++) {
      if (teacherForClasses[i].classTeacherId === this.user['staffId']) {
        this.standardForClassTeacher.push(teacherForClasses[i]);
      }
    }
  }


  getMailCounts() {
    this.userId = this.dataService.getUser()['userId'];
      this.schoolMailService.getInboxCount(this.userId)
        .subscribe((data) => {
          console.log(data);
          this.messages[0].notes = data['PERSONAL'];
          this.messages[2].notes = data['MEETING_REQUEST'];
          this.adminMsgUnreadCount = data['BOARD_ADMIN'];
        }, (error) => {

        });
  }

  onClick() {
    this.dataService.presentToast('Subscription expired');
    setTimeout(() => {
      this.nav.push(PaymentsPage);
    }, 1500);
  }


  goToOtherPage(otherPage) {
    if (!this.enabled && otherPage !== this.paymentPage) {
      this.onClick();
        return
    }
    if (otherPage === 'schoolMailPage') {
      this.showSchoolToggle = !this.showSchoolToggle;
      if (this.showSchoolToggle) {
        this.getMailCounts();
      }
    } else {
      this.showSchoolToggle = false;
      if (otherPage === this.adminMailPage) {
        this.nav.push(otherPage, {isAdminMsg: true});
      } else if (otherPage === this.legalPage) {
        this.nav.push(otherPage, {legal: true});
      } else {
        this.nav.push(otherPage);
      }
    }
  }

  goToLegalPage() {
    this.nav.push(TermsAndConditionPage, {legal: true});
  }

  messageSelected(message) {
    this.showSchoolToggle = !this.showSchoolToggle;
    switch (message.name) {
      case 'Direct Messages':
        this.nav.push(DirectMessagesPage);
        break;
      case 'Group Messages':
        this.nav.push(GroupMessagesPage);
        break;
      case 'Meeting Request':
        this.nav.push(TMeetingRequestsPage);
        break;
    }
  }

  addNewUser() {
    if (!this.enabled) {
      this.onClick();
      return
    }
    this.nav.push(SelectRolePage, {addingUser: true});
  }

  switchUser() {
    this.nav.push(SwitchUserPage);
  }

  logout() {
    this.storage.remove('my_token').then( () => {
      this.availableUserArray = this.dataService.getSavedUsersForSwitching();
      this.usersArray = [];
      this.user = this.dataService.getUser();
      for (let user of this.availableUserArray) {
        if (user['admissionId'] != this.user.admissionId) {
          this.usersArray.push(user);
        }
      }

      if (this.usersArray.length > 0) {
        let user = this.usersArray[0];
        this.dataService.setUser(user);
        this.storage.set('my_token', user['token']).then( () => {
          this.dataService.setUserDetailsForSwitch(this.usersArray);
          this.dataService.switchUser(user);
          this.nav.setRoot(FeedbackFormPage);
        });
      } else {
        this.dataService.logout();
        this.nav.setRoot(SelectRolePage);
      }
    });
  }
}
