import {IonicPage, Navbar, NavController, NavParams, Platform, ToastController} from "ionic-angular";
import {Component, ViewChild} from "@angular/core";
import {TabsPage} from "../tabs/tabs";
import { TabsTeacherPage } from "../tabs-teachers/tabs-teacher";
import {ParentService} from "../../srvices/parent.service";
import {DashboardPage} from "../dashboard/dashboard";
import {DataService} from "../../srvices/data.service";
import {SchoolMailService} from "../../srvices/school-mail.service";
import {FeedbackFormPage} from "../feedback-form/feedback-form";
import {CommonService} from "../../srvices/common.service";

@IonicPage()
@Component({
  selector: 'set-password',
  templateUrl: 'set-password.html',
})
export class SetPasswordPage {
  @ViewChild(Navbar) navbar: Navbar;
  showPass: boolean = false;
  showRePass: boolean = false;
  pwd;
  repwd;
  pwdMatch = false;
  loginType: any;
  unregisterBackButtonAction: any;
  ifClicked = false;

  constructor(private navCtrl: NavController, public navParams: NavParams,
              private parentService: ParentService,
              private ds: DataService,
              private commonService: CommonService,
              private schoolMailService: SchoolMailService,
              private toastCtrl: ToastController,
              private platform: Platform) {
    this.loginType = this.navParams.get('loginType');
    if (this.loginType == 'Teacher') {
      this.ds.setInTeacherPasswordPage(true);
    }
  }

  changeInInput() {
    if (this.pwd === this.repwd) {
      this.pwdMatch = true;
    } else {
      this.pwdMatch = false;
    }
  }

  ionViewDidEnter() {
    this.navbar.backButtonClick = (e: UIEvent) => {
      // Print this event to the console
      console.log(e);

      // Navigate to another page
      if (this.loginType == 'Parent') {
        this.navCtrl.push(DashboardPage);
      }
    }  }

  setPassword() {
    if (this.pwdMatch) {
      if (!this.commonService.checkPasswordRegex(this.pwd)) {
        this.showToast('Password must be at least 8 characters, no more than 15 characters,' +
          ' and must include at least one upper case letter, one lower case letter, and one numeric digit and' +
          ' a special character (@, #, $, %, &. etc..)');
        return;
      }
      this.ifClicked = true;
      this.parentService.setPassword(this.pwd)
        .subscribe((data) => {
          this.showToast('Password has been set successfully');
          if (this.loginType === 'Parent') {
            this.setUserParent();
          } else {
            this.ds.setInTeacherPasswordPage(false);
          }
          this.goToTabsPage();
        }, (error) => {

        }, () => {
          this.ifClicked = false;
        });
    } else {
      this.showToast('Entered Passwords did not match');
    }
  }

  setUserParent() {
    this.schoolMailService.getUserContext()
      .subscribe( (data) => {
        this.ds.setUserDetails(data);
      }, (error) => {

      });
  }

  showToast(msg) {
     let toast = this.toastCtrl.create({
        message: msg,
        duration: 3000,
        position: 'top'
      });
      toast.present();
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
    if (this.loginType == 'Parent') {
      this.navCtrl.setRoot(TabsPage);
    }

  }

  ionViewWillLeave() {
    this.unregisterBackButtonAction && this.unregisterBackButtonAction();
  }

  goToTabsPage() {
    if (this.loginType == 'Parent') {
      this.navCtrl.setRoot(TabsPage);
    } else if (this.loginType == 'Teacher') {
      this.navCtrl.setRoot(TabsTeacherPage);
    }
    
  }
}
