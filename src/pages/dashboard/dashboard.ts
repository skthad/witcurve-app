import {Component, NgZone} from '@angular/core';
import {AlertController, IonicPage, NavController, NavParams, Platform} from 'ionic-angular';
import {SelectRolePage} from "../select-role/select-role";
import {TabsPage} from "../tabs/tabs";
import {Storage} from "@ionic/storage";
import {DataService} from "../../srvices/data.service";
import {TabsTeacherPage} from "../tabs-teachers/tabs-teacher";
import { TGlobalProvider } from '../../providers/t-global/t-global';
import {SchoolMailService} from "../../srvices/school-mail.service";
import {FeedbackFormPage} from "../feedback-form/feedback-form";
import {environment} from "../../environments/environment";
import {InAppBrowser} from "@ionic-native/in-app-browser";
import {SetPasswordPage} from "../set-password/set-password";
import {EventService} from "../../srvices/event.service";

/**
 * Generated class for the DashboardPage page.
 *
 * See https://ionicframework.com/docs/components/#navigation for more info on
 * Ionic pages and navigation.
 */

@IonicPage()
@Component({
  selector: 'page-dashboard',
  templateUrl: 'dashboard.html',
})
export class DashboardPage {
  user;
  appVersion;
  mobileMetaData;
  availableUserArray ;
  usersArray;
  id;
  date;
  courseId;
  inPage;
  constructor(public navCtrl: NavController, public navParams: NavParams, private storage: Storage,
              private schoolMailService: SchoolMailService,
              private platform: Platform,
              private iab: InAppBrowser,
              private zone: NgZone,
              private  eventService: EventService,
              private alertCtrl: AlertController,
              private  ds: DataService,  public tGlobal: TGlobalProvider) {
    this.user = this.ds.getUser();
    if (navParams.get('id') || ((navParams.get('id') === 0 ))) {
      this.id = navParams.get('id');
      if (navParams.get('date')) {
        this.date = navParams.get('date');
      }
      if (navParams.get('courseId')) {
        this.courseId = navParams.get('courseId');
      }
      this.inPage = true;
    }
    this.appVersion = environment.appVersion;
    this.getLatestVersion();
    this.ds.getLoginError().subscribe( () => {
      if (this.platform.is('cordova')) {
        this.deletePushToken();
      }
      this.logout();
      this.storage.remove('my_token').then( () => {
        this.navCtrl.setRoot(SelectRolePage);
        this.ds.logout();
        }
      );

    });
  }

  logout() {
    this.availableUserArray = this.ds.getSavedUsersForSwitching();
    this.usersArray = [];
    this.user = this.ds.getUser();
    for (let user of this.availableUserArray) {
      if (user['admissionId'] != this.user.admissionId) {
        this.usersArray.push(user);
      }
    }

    if (this.usersArray.length > 0) {
        this.ds.setUserDetailsForSwitch(this.usersArray);
    }
  }

    deletePushToken() {
      this.eventService.deleteToken(this.user['userId'])
        .subscribe( () => {

        });
    }

  getLatestVersion() {
    this.schoolMailService.getMobileDataFormattedByInstituteId(environment.instituteId)
      .subscribe( (data) => {
        if (this.platform.is('android')) {
          this.mobileMetaData = data['android'];
        } else if (this.platform.is('ios')) {
          this.mobileMetaData = data['ios'];
        }
        this.checkVersion();
      }, (error) => {

      });
  }

  checkVersion() {
    if (this.mobileMetaData) {
       var isMinimumFail = this.isRemoteAppLatest(this.mobileMetaData['minimum']);
       if (isMinimumFail) {
         let alert = this.alertCtrl.create({
           title: 'Update Required',
           message: 'An update to ' + environment.name + ' is required to continue.',
           enableBackdropDismiss: false, // <- Here! :)
           buttons: [{
             text: 'Update',
             handler: () => {
               let browser = this.iab.create(this.mobileMetaData['url'], '_system');
             }
           }
           ]
         });
         alert.present();
         alert.onWillDismiss( () => {
           this.checkVersion();
         });

       } else {
         var isLatestFail = this.isRemoteAppLatest(this.mobileMetaData['latest']);
         if (isLatestFail) {
           let alert = this.alertCtrl.create({
             title: 'Update Available',
             message: 'An update to ' + environment.name + ' is available. Would you like to update?',
             enableBackdropDismiss: false, // <- Here! :)
             buttons: [{
               text: 'Not Now',
               handler: () => {
               }
             },
               {
               text: 'Update',
               handler: () => {
                 let browser = this.iab.create(this.mobileMetaData['url'], '_system');
               }
             }
             ]
           });
           alert.present();
           alert.onWillDismiss(() => {
             // this.checkVersion();
           });
         }

       }
    }
  }

  isRemoteAppLatest(version) {
    var versionArray = version.split('.').map((d) => parseInt(d));
    var currentAppArray = this.appVersion.split('.').map((d) => parseInt(d));
    for ( let i = 0; i< 3; i++){
      if (versionArray[i] >  currentAppArray[i]) {
        return true
      } else if ( versionArray[i] == currentAppArray[i]) {

      } else if ( versionArray[i] < currentAppArray[i]){
        return false
      }
    }
    return false;

  }



  ionViewWillEnter() {
    // this.navCtrl.push(SelectRolePage);
    if (!(this.id || (this.id === 0)) || !this.inPage) {
      this.storage.get('my_token').then((val) => {
        console.log('clear clear');
        // alert('self ');
        if (val && this.user) {
          if (this.user['loginType'] === 'Parent') {
            this.setUserParent();
            this.navCtrl.setRoot(TabsPage);
          } else if (this.user['loginType'] === 'Teacher') {
            this.setUserContextForTeacher();
            this.tGlobal.teacherId = this.user['staffId'];
            this.tGlobal.teacherUserId = this.user['userId'];
            if (this.ds.getInTeacherPasswordPage()) {
              this.navCtrl.setRoot(SetPasswordPage, {
                loginType: 'Teacher'
              });
            } else {
              this.navCtrl.setRoot(TabsTeacherPage);
            }
          } else {
            this.navCtrl.push(SelectRolePage);
          }
        } else {
          this.navCtrl.push(SelectRolePage);
        }
      });
    } else {
      // alert('psuh');
      // if (this.user['loginType'] === 'Parent') {
      //   this.setUserParent();
      //   this.zone.run( () => {
      //     this.navCtrl.setRoot(TabsPage, {
      //       id: this.id,
      //       date: this.date
      //     });
      //   });
      //
      // } else if (this.user['loginType'] === 'Teacher') {
      //   this.setUserContextForTeacher();
      //   this.tGlobal.teacherId = this.user['staffId'];
      //   this.tGlobal.teacherUserId = this.user['userId'];
      //   if (this.ds.getInTeacherPasswordPage()) {
      //     this.navCtrl.setRoot(SetPasswordPage, {
      //       loginType: 'Teacher'
      //     });
      //   } else {
      //     this.zone.run( () => {
      //       this.navCtrl.setRoot(TabsTeacherPage, {
      //         id: this.id,
      //         date: this.date
      //       });
      //     });
      //
      //   }
      // }
    }
  }

  setUserParent() {
    this.schoolMailService.getUserContext()
      .subscribe( (data) => {
        this.ds.setUserDetails(data);
      }, (error) => {

      });
  }

  setUserContextForTeacher() {
    this.schoolMailService.getUserContext()
      .subscribe( (data) => {
        this.ds.setUserDetailsForTeacher(data);
      }, (error) => {

      });
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad DashboardPage das');
    if (this.id || (this.id === 0)) {
      if (this.user['loginType'] === 'Parent') {
        this.setUserParent();
        this.zone.run( () => {
          this.navCtrl.setRoot(TabsPage, {
            id: this.id,
            date: this.date,
            courseId: this.courseId
          });
        });

      } else if (this.user['loginType'] === 'Teacher') {
        this.setUserContextForTeacher();
        this.tGlobal.teacherId = this.user['staffId'];
        this.tGlobal.teacherUserId = this.user['userId'];
        if (this.ds.getInTeacherPasswordPage()) {
          this.navCtrl.setRoot(SetPasswordPage, {
            loginType: 'Teacher'
          });
        } else {
          this.zone.run( () => {
            this.navCtrl.setRoot(TabsTeacherPage, {
              id: this.id,
              date: this.date
            });
          });

        }
      }
    }
  }
  ionViewWillLeave() {
    this.inPage = false;
  }



}
