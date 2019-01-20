import {IonicPage, NavController, NavParams} from "ionic-angular";
import {Component} from "@angular/core";
import {TabsPage} from "../tabs/tabs";
import { TabsTeacherPage } from "../tabs-teachers/tabs-teacher";

@IonicPage()
@Component({
  selector: 'set-password',
  templateUrl: 'set-password.html',
})
export class SetPasswordPage {
  showPass: boolean = false;
  showRePass: boolean = false;
  pwd;
  repwd;
  pwdMatch = false;
  loginType: any;

  constructor(private navCtrl: NavController, public navParams: NavParams) {
    this.loginType = this.navParams.get('loginType');
  }

  changeInInput() {
    if (this.pwd === this.repwd) {
      this.pwdMatch = true;
    } else {
      this.pwdMatch = false;
    }
  }

  goToTabsPage() {
    if (this.loginType == 'Parent') {
      this.navCtrl.push(TabsPage);
      this.navCtrl.setRoot(TabsPage);
    } else if (this.loginType == 'Teacher') {
      this.navCtrl.push(TabsTeacherPage);
      this.navCtrl.setRoot(TabsTeacherPage);
    }
    
  }
}
