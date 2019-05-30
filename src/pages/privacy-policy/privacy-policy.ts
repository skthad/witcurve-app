import {Component} from '@angular/core';
import { ModalController, NavController} from 'ionic-angular';
import {ParentDiaryService} from "../../srvices/parent-diary.service";

@Component({
  selector: 'page-privacy-policy',
  templateUrl: 'privacy-policy.html'
})
export class PrivacyPolicyPage {

  constructor(public navCtrl: NavController,
              public modalCtrl: ModalController,
              public pds: ParentDiaryService) {


  }

  ionViewWillEnter() {

  }


}
