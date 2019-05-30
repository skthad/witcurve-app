import { Component } from "@angular/core";
import { NavController, NavParams, ViewController } from "ionic-angular";
import {DataService} from "../../../srvices/data.service";
import * as moment from "moment";
import {NoticeService} from "../../../srvices/notice.service";
import {TermsAndConditionPage} from "../../terms-and-condition/terms-and-condition";
import {PrivacyPolicyPage} from "../../privacy-policy/privacy-policy";
@Component({
  selector: 'terms-policies-popup',
  templateUrl: 'terms-policies-popup.html'
})

export class TermsPoliciesPopup {
  user;
  event;
  time;
  courseContents;
  ifmodalContentClicked = false;

  constructor( public navCtrl: NavController,
               public navParams: NavParams,
               private ds: DataService,
               private noticeService: NoticeService,
               public viewCtrl: ViewController) {

    this.user = this.ds.getUser();
    // this.getCourseContentOfId()

  }
  doAgree(isAgree) {
    if (isAgree) {
      this.ds.setTermsPolicies(isAgree);
    }
    this.closeModal();
  }



  openTermsAndCondition(section) {

    switch (section) {
      case 1:
        this.navCtrl.push(TermsAndConditionPage);
        break;
      case 2:
        this.navCtrl.push(PrivacyPolicyPage);
        break;
    }
  }

  closeModal(){
    this.viewCtrl.dismiss();
  }

  showModal() {
    this.ifmodalContentClicked = true
  }

  dismissModalClicked() {
    if (!this.ifmodalContentClicked) {
      this.dismissModal();
    }
    this.ifmodalContentClicked = false;
  }

  dismissModal() {
      this.viewCtrl.dismiss();
  }
}
