import {Component} from '@angular/core';
import {ModalController, NavController, NavParams} from 'ionic-angular';
import {ParentDiaryService} from "../../srvices/parent-diary.service";
import {PrivacyPolicyPage} from "../privacy-policy/privacy-policy";

@Component({
  selector: 'page-term-condition',
  templateUrl: 'terms-and-condition.html'
})
export class TermsAndConditionPage {
legal;

  constructor(public navCtrl: NavController,
              public modalCtrl: ModalController,
              private navParams: NavParams,
              public pds: ParentDiaryService) {
    if (navParams.get('legal')) {
      this.legal = navParams.get('legal');
    }

  }

  ionViewWillEnter() {

  }

  openPrivacyPolicy() {
    this.navCtrl.push(PrivacyPolicyPage, {
      legal: this.legal
    });
  }


}
