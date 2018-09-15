import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams } from 'ionic-angular';
import { RequestOtpPage } from '../request-otp/request-otp';
import { TeachersHomepagePage } from '../teachers-homepage/teachers-homepage';
import {SelectRolePage} from "../select-role/select-role";
import {TabsTeacherPage} from "../tabs-teachers/tabs-teacher";

/**
 * Generated class for the LoginPage page.
 *
 * See https://ionicframework.com/docs/components/#navigation for more info on
 * Ionic pages and navigation.
 */

@IonicPage()
@Component({
  selector: 'page-login',
  templateUrl: 'login.html',
})
export class LoginPage {
  isParent: boolean;
  loginType;
  id;
  error;

  constructor(public navCtrl: NavController, public navParams: NavParams) {
    this.loginType = this.navParams.get('loginType');
    this.loginType == 'Parent' ? this.isParent = true : this.isParent = false;
  }

  ionViewWillEnter() {
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad LoginPage');
  }

  getUserInfo() {
    if(this.isParent) {
      this.navCtrl.push(RequestOtpPage);
    }
    else {
      this.navCtrl.push(TabsTeacherPage);
    }
  }

  tempFunction() {
    this.navCtrl.push(TeachersHomepagePage);
    console.log('redirecting to teacher dairy page, please resolve this flow');
  }

}
