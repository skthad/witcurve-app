import {IonicPage, NavController, NavParams, Platform} from "ionic-angular";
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
  unregisterBackButtonAction: any;

  constructor(private navCtrl: NavController, public navParams: NavParams,
              private platform: Platform) {
    this.loginType = this.navParams.get('loginType');
  }

  changeInInput() {
    if (this.pwd === this.repwd) {
      this.pwdMatch = true;
    } else {
      this.pwdMatch = false;
    }
  }


  ionViewWillEnter() {
    this.initializeBackButtonCustomHandler();
  }

  initializeBackButtonCustomHandler() {
    this.unregisterBackButtonAction = this.platform.registerBackButtonAction((event) => {
      console.log('Prevent Back Button Page Change');

      // this.goBack();
      this.backButtonClick();
    }, 101); // Priority 101 will override back button handling (we set in app.component.ts) as it is bigger then priority 100 configured in app.component.ts file */
  }

  backButtonClick() {
    this.navCtrl.popToRoot();
  }

  ionViewWillLeave() {
    this.unregisterBackButtonAction && this.unregisterBackButtonAction();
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
