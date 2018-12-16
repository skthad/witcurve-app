import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams } from 'ionic-angular';
import { RequestOtpPage } from '../request-otp/request-otp';
import { TeachersHomepagePage } from '../teachers-homepage/teachers-homepage';
import {SelectRolePage} from "../select-role/select-role";
import {TabsTeacherPage} from "../tabs-teachers/tabs-teacher";
import {DataService} from "../../srvices/data.service";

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
  termsAccepted = true;
  error;
  isTeacher: boolean;

  constructor(public navCtrl: NavController, public navParams: NavParams, public ds: DataService) {
    this.loginType = this.navParams.get('loginType');
    this.loginType == 'Parent' ? this.isParent = true : this.isParent = false;
    this.loginType == 'Teacher' ? this.isTeacher = true : this.isTeacher = false;
  }

  ionViewWillEnter() {
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad LoginPage');
  }

  getUserInfo() {
    if (this.id && this.termsAccepted)  {
      this.ds.setAdmissionId(this.id);
      this.error = null;
      if(this.isParent) {
        this.navCtrl.push(RequestOtpPage , {loginType: this.loginType} );
      }
      else if (this.isTeacher) {
        // this.navCtrl.push(TabsTeacherPage);
        this.navCtrl.push(RequestOtpPage , {loginType: this.loginType} );
      }
    } else if (!this.id) {
      this.error = 'Please enter id';
    } else if (!this.termsAccepted) {
      this.error = 'Please Accept the Terms & conditions';
    }
  }

  tempFunction() {
    this.navCtrl.push(TeachersHomepagePage);
    console.log('redirecting to teacher dairy page, please resolve this flow');
  }

}
