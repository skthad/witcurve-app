import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams } from 'ionic-angular';
import {ComposeMailPage} from "../compose-mail/compose-mail";

/**
 * Generated class for the NoticeBoardPage page.
 *
 * See https://ionicframework.com/docs/components/#navigation for more info on
 * Ionic pages and navigation.
 */

@Component({
  selector: 'page-mail-data',
  templateUrl: 'mail-data.html',
})
export class MailDataPage {
  messageData;

  constructor(public navCtrl: NavController, public navParams: NavParams) {
  this.messageData = this.navParams.get('msgData');
  }

  ionViewDidEnter() {
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad NoticeBoardPage');
  }

  replyMail() {
    this.navCtrl.push(ComposeMailPage, {
      recipient: this.messageData.messageArray[this.messageData.messageArray.length - 1].postedBy,
      title: this.messageData.title
    })
  }

}
