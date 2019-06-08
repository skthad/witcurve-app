import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams } from 'ionic-angular';
import {ComposeMailPage} from "../compose-mail/compose-mail";
import {SchoolMailService} from "../../../srvices/school-mail.service";
import {DataService} from "../../../srvices/data.service";
import {titleCase} from "@ionic/app-scripts";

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
  userId;
  title = 'School Mail';
  constructor(public navCtrl: NavController, public navParams: NavParams,
              private ds: DataService,
              private schoolMailService: SchoolMailService) {
  this.messageData = this.navParams.get('msgData');
  this.msgType = this.navParams.get('msgType');
  this.userId = this.ds.getUser()['userId'];
    if (this.msgType=== 'direct') {
      this.readMsgThread();
    }
    if (this.msgType=== 'meetingRequest') {
      this.title = 'Meeting Request';
      this.readMsgThread();
    }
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
    this.openedMail.push(content)
  }

  readMsgThread() {
    for (let i = 0; i< this.messageData.messageDTOs.length; i++) {
      if (!this.messageData.messageDTOs[i].read && this.userId !== this.messageData.messageDTOs[i].fromUserId) {
        this.schoolMailService.readMessageThread(this.messageData.messageDTOs[i].id)
          .subscribe((data) => {
          }, (error) => {
          });
      }
    }
  }

  toggleOpenedMail(i) {
  this.openedMail[i].open = !this.openedMail[i].open;
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad');
  }

  replyMail() {
    let toUserId;
    if (this.userId === this.messageData.messageDTOs[this.messageData.messageDTOs.length - 1].toUserId ) {
      toUserId = this.messageData.messageDTOs[this.messageData.messageDTOs.length - 1].fromUserId;
    } else {
      toUserId = this.messageData.messageDTOs[this.messageData.messageDTOs.length - 1].toUserId;
    }
    this.navCtrl.push(ComposeMailPage, {
      recipient: this.messageData.messageDTOs[this.messageData.messageDTOs.length - 1].createdBy,
      title: this.messageData.messageDTOs[this.messageData.messageDTOs.length - 1].subject,
      threadId: this.messageData.id,
      toUserId: toUserId,
      msgType: this.msgType
    });
  }

}
