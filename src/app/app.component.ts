import {Component, NgZone, ViewChild} from '@angular/core';
import {App, MenuController, ModalController, Nav, Platform, Tab, Tabs} from 'ionic-angular';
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
import {Deeplinks} from "@ionic-native/deeplinks";
import {EventService} from "../srvices/event.service";
import {ELocalNotificationTriggerUnit, LocalNotifications} from "@ionic-native/local-notifications";
import {assertLessThan} from "@angular/core/src/render3/assert";
import {TimetablePage} from "../pages/timetable/timetable";
import {FCM} from "@ionic-native/fcm";
import {AlertController} from "ionic-angular";

@Component({
  templateUrl: 'app.html'
})
export class MyApp {
  rootPage:any = DashboardPage;
  rootPageParams = {};
  userName:string;
  classDetails:string;
  profilePage:any = ProfilePage;
  attendancePage:any = AttendancePage;
  timetablePage:any = TimetablePage;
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
  teacherMgsUnreadCount = 0;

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
  @ViewChild(Nav) navs:Nav;
  showSplash = true;
  enabled = true;

  constructor(  statusBar: StatusBar, splashScreen: SplashScreen,
              private app: App,
              private dataService: DataService,
              private screenOrientation: ScreenOrientation,
              private storage: Storage,
              private eventService: EventService,
              private keyboard: Keyboard,
              private platform: Platform,
              private deeplinks: Deeplinks,
              private localNotifications: LocalNotifications,
              private zone: NgZone,
              private alertCtrl: AlertController,
              private modalCtrl: ModalController,
              private menuCtrl: MenuController,
              // private push: Push,
                private fcm: FCM,
              // priatvate nsns: Push
              private schoolMailService: SchoolMailService) {
    // splashScreen.hide();
    platform.ready().then(() => {
      // Okay, so the platform is ready and our plugins are available.
      // Here you can do any higher level native things you might need.
      statusBar.hide();
      splashScreen.hide();
      setTimeout( () => {
        this.showSplash = false;
      }, 3000);


      if (platform.is('android')) {
        this.screenOrientation.lock(this.screenOrientation.ORIENTATIONS.PORTRAIT);
      }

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
    if (platform.is('cordova')) {
      this.createPushNotifications();
      this.handleClickedLocalNotifications();
      this.setFCM();

    }
    this.setDeeplinks();
    });
  }

  setFCM() {

    this.fcm.subscribeToTopic('marketing');

    this.fcm.getToken().then(token => {

      this.dataService.setPushToken(token);
    });

    this.fcm.onNotification().subscribe(data => {
      if(data.wasTapped){
        this.sendToPath(data.url);
      } else {
        if (this.platform.is('ios')) {
          this.createPopupForIOS(data);
        } else {
          this.createLocalNotification(data);
        }
      }
    }, (error) => {
    });

    this.fcm.onTokenRefresh().subscribe(token => {
      this.dataService.setPushToken(token);
    });

    this.fcm.unsubscribeFromTopic('marketing');
  }

  handleClickedLocalNotifications() {
    this.localNotifications.on('click').subscribe(res => {
      // alert(JSON.stringify(res));
      this.sendToPath(res.data.mydata);
      this.localNotifications.clear(res.id);
    });
  }

  setDeeplinks() {

    this.deeplinks.route({
      '/about-us': TabsPage,
    }).subscribe(match => {
      // match.$route - the route we matched, which is the matched entry from the arguments to route()
      // match.$args - the args passed in the link
      // match.$link - the full link data
      console.log('Successfully matched route', match);
     this.setPath(match);
    }, nomatch => {
      // nomatch.$link - the full link data
      console.error('Got a deeplink that didn\'t match', nomatch);
    });
  }

  setPath(match) {
    switch(match.$link.path) {
      case '/about-us':
        this.nav.setRoot(TabsPage);
    }
  }

  createPushNotifications() {
    /*this.push.hasPermission()
      .then((res: any) => {

        if (res.isEnabled) {
          console.log('We have permission to send push notifications');
        } else {
          console.log('We do not have permission to send push notifications');
        }

      });
    // this.push.

// Create a channel (Android O and above). You'll need to provide the id, description and importance properties.
    this.push.createChannel({
      id: "testchannel1",
      description: "My first test channel",
      // The importance property goes from 1 = Lowest, 2 = Low, 3 = Normal, 4 = High and 5 = Highest.
      importance: 3
    }).then(() => console.log('Channel created'));

// Delete a channel (Android O and above)
    this.push.deleteChannel('testchannel1').then(() => console.log('Channel deleted'));

// Return a list of currently configured channels
    this.push.listChannels().then((channels) => console.log('List of channels', channels));

// to initialize push notifications

    const options: PushOptions = {
      android: {
        senderID: '654956651530'
      },
      ios: {
        alert: 'true',
        badge: true,
        sound: 'false'
      }
    };

    const pushObject: PushObject = this.push.init(options);


    pushObject.on('notification').subscribe((notification: any) =>  {
      alert(JSON.stringify(notification));
      if (notification.additionalData.foreground) {
        // alert(JSON.stringify(notification));
        this.createLocalNotification(notification);
      }
      alert(JSON.stringify(notification));

       if (!notification.additionalData.foreground) {
         alert('not foreground');
         alert(JSON.stringify(notification));
         if (notification.additionalData.url.indexOf('?') > -1) {
           alert('in if');
           this.sendToPath(notification.additionalData.url);
         }

      }
      // alert(JSON.stringify(notification));


      // NotificationEventAdditionalData.
      console.log('Received a notification', notification)
    });

    pushObject.on('registration').subscribe((registration: any) => {
        console.log('Device registered', registration);

      this.dataService.setPushToken(registration.registrationId.toString());
      }
    );

    pushObject.on('error').subscribe(error => console.error('Error with Push plugin', error));*/
  }

  sendToPath(url) {

    const urlParams = new URLSearchParams(url);
    // alert(JSON.stringify(urlParams));
    const userId = urlParams.get('userId');
    let users ;

    if (userId) {
      users = userId.split(',');
    }
    // alert(JSON.stringify(notice));
    // let index = (url.split('bout-us/')[1]).split('?')[0];
    // alert('notified');    // alert('notified');

    if (!userId) {
      this.storage.get('my_token').then( (data) => {
        if (data) {
          this.openLink(url);
          return;
        } else {
          return;
        }
      });
    }
    let user = this.dataService.getUser();
    if (users.indexOf(user.userId.toString()) < 0) {
      let availbleUsers = this.dataService.getSavedUsersForSwitching();
      let pageOpened = false;
      for (let oneUser of availbleUsers) {
        if (users.indexOf(oneUser.userId.toString()) > -1) {
          pageOpened = true;
          this.storage.set('my_token', oneUser['token']).then( () => {
            this.dataService.setUser(oneUser);
            this.openLink(url);
          });
        }
      }
      if (!pageOpened) {
        this.storage.get('my_token').then( (data) => {
          if (data) {
            this.openLink(url);
          }
        });
      }
    } else {
      this.openLink(url);
    }

  }

  openLink(url) {
    const urlParams = new URLSearchParams(url);
    const direct = urlParams.get('direct');
    const diary = urlParams.get('diary');
    const notice = urlParams.get('notice');
    const group = urlParams.get('group');
    const event = urlParams.get('event');
    const date = urlParams.get('date');
    const meeting = urlParams.get('meeting');
    const admin = urlParams.get('admin');
    const leave = urlParams.get('leave');
    const absent = urlParams.get('absent');
    const marks = urlParams.get('marks');
    const courseId = urlParams.get('courseId');
    const gradeCard = urlParams.get('gradeCard');
    let id;
    if (diary) {
      id = 0;
    } else if (notice) {
      id = 4;
    } else if (direct) {
      id = 5;
    } else if (group) {
      id = 6;
    } else if (meeting) {
      id = 7;
    } else if (admin) {
      id = 8;
    } else if (leave) {
      id = 9;
    } else if (absent) {
      id = 10;
    } else if (event) {
      id = 1;
    } else if (marks && courseId) {
      id = 3;
    } else if (gradeCard) {
      id = 2;
    }

    this.zone.run(() => {
      // if
      this.navs.setRoot(DashboardPage, {
        id: id,
        date: date,
        courseId: courseId
      });
    });

  }

  createPopupForIOS(notification) {
    let alert = this.alertCtrl.create({
      title: 'You got a new notification',
      message: notification.aps.alert,
      enableBackdropDismiss: false,
      buttons: [{
        text: 'CANCEL',
        cssClass: 'red-color-button',
        handler: () => {

        }
      },
        {
          text: 'OPEN NOW',
          handler: () => {
            this.sendToPath(notification.url);
          }
        }
      ]
    });
    alert.present();
  }
  createLocalNotification(notification) {
    let localNotifictaion =  {
      text: notification.body,
      id: this.dataService.getLocalNotificationId() + 1,
      data: { mydata: notification.url },
      trigger: { in: 1, unit: ELocalNotificationTriggerUnit.SECOND },
      autoClear: false,
      foreground: true
    };
    this.dataService.setLocalNotificationId(localNotifictaion.id);
      this.localNotifications.schedule(localNotifictaion);
  }
  getData(data) {
    this.messages[0].notes = data['unreadCount']['PERSONAL'];
    this.messages[2].notes = data['unreadCount']['MEETING_REQUEST'];
    this.teacherMgsUnreadCount = (this.messages[0].notes ? this.messages[0].notes : 0) + (this.messages[2].notes ? this.messages[2].notes : 0);
    this.adminMsgUnreadCount = data['unreadCount']['BOARD_ADMIN'];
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
      this.enabled = true;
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
          this.teacherMgsUnreadCount = (this.messages[0].notes ? this.messages[0].notes : 0) + (this.messages[2].notes ? this.messages[2].notes : 0);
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

  deletePushToken() {
    this.eventService.deleteToken(this.user['userId'])
      .subscribe( () => {

      });
  }

  logout() {
    if (this.platform.is('cordova')) {
      this.deletePushToken();
    }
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
          this.nav.setRoot(TabsPage);
        });
      } else {
        this.dataService.logout();
        this.nav.setRoot(SelectRolePage);
      }
    });
  }
}
