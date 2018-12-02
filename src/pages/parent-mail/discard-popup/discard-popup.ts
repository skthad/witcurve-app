import { Component } from '@angular/core';
import {IonicPage, NavController, NavParams, ViewController} from 'ionic-angular';
import {ComposeMailPage} from "../compose-mail/compose-mail";

/**
 * Generated class for the NoticeBoardPage page.
 *
 * See https://ionicframework.com/docs/components/#navigation for more info on
 * Ionic pages and navigation.
 */

@Component({
  selector: 'page-discard-popup',
  templateUrl: 'discard-popup.html',
})
export class DiscardPopupPage {

  constructor(public navCtrl: NavController, public navParams: NavParams,
              private viewCtrl: ViewController) {
  }

  ionViewDidEnter() {
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad NoticeBoardPage');
  }

  goBack(data) {
    this.viewCtrl.dismiss( {data: data});
  }
}
