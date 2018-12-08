import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams } from 'ionic-angular';
import {ComposeMailPage} from "../compose-mail/compose-mail";
import {SchoolMailService} from "../../../srvices/school-mail.service";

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
  openedMail = [];
  msgType;

  constructor(public navCtrl: NavController, public navParams: NavParams,
              private schoolMailService: SchoolMailService) {
  this.messageData = this.navParams.get('msgData');
  this.msgType = this.navParams.get('msgType');
  }

  ionViewDidEnter() {
  }

  ionViewWillEnter() {
    this.generateOpenMailData();
  }

  ionViewWillLeave() {
    this.openedMail = [];
  }

  generateOpenMailData() {
    let content;
    for (let i = 0; i < this.messageData.messageDTOs.length - 1; i++) {
      content = {
        open: false
      };
      this.openedMail.push(content)
    }
    content = {
      open : true
    };
    this.readMsgThread(this.messageData.messageDTOs.length - 1);
    this.openedMail.push(content)
  }

  readMsgThread(i) {

    let fromUserId = 67;
    if ( !this.messageData.messageDTOs[i].read && fromUserId !== this.messageData.messageDTOs[i].fromUserId) {
      this.schoolMailService.readMessageThread(this.messageData.messageDTOs[i].id)
        .subscribe( (data) => {
          console.log(525);
        }, (error) => {
            console.log(222);
        });
    }
  }

  toggleOpenedMail(i) {
  this.openedMail[i].open = !this.openedMail[i].open;
  if (this.openedMail[i].open ) {
    this.readMsgThread(i);
  }
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad');
  }

  replyMail() {
    this.navCtrl.push(ComposeMailPage, {
      recipient: this.messageData.messageDTOs[this.messageData.messageDTOs.length - 1].createdBy,
      title: this.messageData.messageDTOs[this.messageData.messageDTOs.length - 1].subject,
      threadId: this.messageData.id
    })
  }

}
