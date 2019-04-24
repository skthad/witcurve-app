import {Component} from '@angular/core';
import { IonicPage, NavController, NavParams, ToastController } from 'ionic-angular';
import { LeaveSubmitPage } from '../leave-submit/leave-submit';
import {DataService} from "../../srvices/data.service";
import {SchoolMailService} from "../../srvices/school-mail.service";
import {CalendarComponentOptions} from "ion2-calendar";
import {DomSanitizer} from "@angular/platform-browser";
import {TabsPage} from "../tabs/tabs";

/**
 * Generated class for the ApplyleavePage page.
 *
 * See https://ionicframework.com/docs/components/#navigation for more info on
 * Ionic pages and navigation.
 */

@IonicPage()
@Component({
  selector: 'page-feedback-form',
  templateUrl: 'feedback-form.html',
})
export class FeedbackFormPage {
  studentName: string = '' ;
  fromDate: any;
  toDate: any;
  workingDays;
  missingContent = '"Math Test", "English Quiz"';
  iUnderstand: boolean;
  user;
  type = 'js-date';
  dateRange: { from: string; to: string; };
  optionsRange: CalendarComponentOptions = {
    pickMode: 'range',
    from: new Date(),
    to: 0
  };
  formSrc;
  count = 0;
  wait = true;
  src = 'https://docs.google.com/forms/d/e/1FAIpQLSdqbxBVFITF8YBIyY1Z8mFaESiDHwOop7rVqq4o3m4eDqQwWg/viewform';
  constructor(public navCtrl: NavController, public navParams: NavParams, public toastCtrl: ToastController,
              private schoolMailService: SchoolMailService,
              private sanitizer: DomSanitizer,
              private ds : DataService) {
    this.user = this.ds.getUser();
    this.formSrc  = this.sanitizer.bypassSecurityTrustResourceUrl(this.src);
    setTimeout( () => {
      this.wait = false;
    }, 3000);

  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad ApplyleavePage');
  }

  skipSurvey() {
    this.navCtrl.setRoot(TabsPage);
  }

  urlChanged(event) {
    console.log(event);
    this.count++;
    console.log(this.count);
    if (this.count == 3 || !this.wait) {
      this.navCtrl.setRoot(TabsPage);
    }
  }
}
