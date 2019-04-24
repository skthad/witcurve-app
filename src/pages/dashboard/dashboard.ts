import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams } from 'ionic-angular';
import {SelectRolePage} from "../select-role/select-role";
import {TabsPage} from "../tabs/tabs";
import {Storage} from "@ionic/storage";
import {DataService} from "../../srvices/data.service";
import {TabsTeacherPage} from "../tabs-teachers/tabs-teacher";
import { TGlobalProvider } from '../../providers/t-global/t-global';
import {SchoolMailService} from "../../srvices/school-mail.service";
import {FeedbackFormPage} from "../feedback-form/feedback-form";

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
  constructor(public navCtrl: NavController, public navParams: NavParams, private storage: Storage,
              private schoolMailService: SchoolMailService,
              private  ds: DataService,  public tGlobal: TGlobalProvider) {
    this.user = this.ds.getUser();
    this.ds.getLoginError().subscribe( () => {
      this.storage.remove('my_token').then( () => {
        this.navCtrl.setRoot(SelectRolePage);
        this.ds.logout();
        }
      );

    });
  }

  ionViewWillEnter() {
    // this.navCtrl.push(SelectRolePage);
    this.storage.get('my_token').then((val) => {
      console.log('clear clear');
      if (val && this.user) {
        if (this.user['loginType'] === 'Parent') {
          this.setUserParent();
          this.navCtrl.setRoot(FeedbackFormPage);
        } else if (this.user['loginType'] === 'Teacher') {
          this.setUserContextForTeacher();
          this.tGlobal.teacherId = this.user['staffId'];
          this.tGlobal.teacherUserId = this.user['userId'];
          this.navCtrl.setRoot(TabsTeacherPage);
        } else {
          this.navCtrl.push(SelectRolePage);
        }
      } else {
        this.navCtrl.push(SelectRolePage);
      }
    });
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
  }

}
