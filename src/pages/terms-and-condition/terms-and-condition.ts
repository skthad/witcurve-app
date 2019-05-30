import {Component} from '@angular/core';
import { ModalController, NavController} from 'ionic-angular';
import {ParentDiaryService} from "../../srvices/parent-diary.service";

@Component({
  selector: 'page-term-condition',
  templateUrl: 'terms-and-condition.html'
})
export class TermsAndConditionPage {


  constructor(public navCtrl: NavController,
              public modalCtrl: ModalController,
              public pds: ParentDiaryService) {


  }

  ionViewWillEnter() {

  }


}
