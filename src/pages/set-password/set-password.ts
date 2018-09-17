import {IonicPage, NavController} from "ionic-angular";
import {Component} from "@angular/core";
import {TabsPage} from "../tabs/tabs";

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

  constructor(private navCtrl: NavController) {

  }

  changeInInput() {
    if (this.pwd === this.repwd) {
      this.pwdMatch = true;
    } else {
      this.pwdMatch = false;
    }
  }

  goToTabsPage() {
    this.navCtrl.push(TabsPage);
  }
}
