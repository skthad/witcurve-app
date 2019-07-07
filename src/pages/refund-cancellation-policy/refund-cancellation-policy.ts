import {Component} from '@angular/core';
import { ModalController, NavController} from 'ionic-angular';
import {ParentDiaryService} from "../../srvices/parent-diary.service";
import {ContactUsPage} from "../contact-us/contact-us";

@Component({
  selector: 'page-refund-cancellation',
  templateUrl: 'refund-cancellation-policy.html'
})
export class RefundCancellationPolicyPage {

  constructor(public navCtrl: NavController,
              public modalCtrl: ModalController) {


  }

  ionViewWillEnter() {

  }

  openContactUs() {
      this.navCtrl.push(ContactUsPage);
  }


}
