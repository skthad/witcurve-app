import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams } from 'ionic-angular';
import { RequestOtpPage } from '../request-otp/request-otp';
import { TeachersHomepagePage } from '../teachers-homepage/teachers-homepage';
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
  isParent: boolean = true;

  constructor(public navCtrl: NavController, public navParams: NavParams) {
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad LoginPage');
  }

  changeLoginType(type) {
    if (type === 'parent') {
      this.isParent = false;
      console.log(this.isParent);
    } else {
      this.isParent = true;
      console.log(this.isParent);
      // this.tempFunction(); // resolve this function
    }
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
