import {Component} from '@angular/core';
import { ModalController, NavController} from 'ionic-angular';
import {ParentDiaryService} from "../../srvices/parent-diary.service";

@Component({
  selector: 'page-contact-us',
  templateUrl: 'contact-us.html'
})
export class ContactUsPage {

  constructor(public navCtrl: NavController,
              public modalCtrl: ModalController) {


  }

  ionViewWillEnter() {

  }



}
