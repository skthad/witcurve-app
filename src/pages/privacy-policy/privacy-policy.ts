import {Component} from '@angular/core';
import {ModalController, NavController, NavParams} from 'ionic-angular';
import {ParentDiaryService} from "../../srvices/parent-diary.service";
import {RefundCancellationPolicyPage} from "../refund-cancellation-policy/refund-cancellation-policy";

@Component({
  selector: 'page-privacy-policy',
  templateUrl: 'privacy-policy.html'
})
export class PrivacyPolicyPage {
  legal;
  constructor(public navCtrl: NavController,
              private navParams: NavParams,
              public modalCtrl: ModalController,
              public pds: ParentDiaryService) {
    if (navParams.get('legal')) {
      this.legal = navParams.get('legal');
    }

  }

  openRefundPage() {
    this.navCtrl.push(RefundCancellationPolicyPage, {
      legal: this.legal
    });
  }

  ionViewWillEnter() {

  }


}
