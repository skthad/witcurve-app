import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams } from 'ionic-angular';
import {ComposeMailPage} from "../compose-mail/compose-mail";
import {MailDataPage} from "../mail-data/mail-data";
import {SchoolMailService} from "../../../srvices/school-mail.service";
import {DataService} from "../../../srvices/data.service";
import {ParentService} from "../../../srvices/parent.service";

/**
 * Generated class for the NoticeBoardPage page.
 *
 * See https://ionicframework.com/docs/components/#navigation for more info on
 * Ionic pages and navigation.
 */

@Component({
  selector: 'page-direct-messages',
  templateUrl: 'direct-messages.html',
})
export class DirectMessagesPage {
  receivedMessageData;
  sentMessageData;
  isReceived: boolean = true;
  messageData;
  userId;
  user;
  viewType = 'receive';
  isAdminMsg;

  constructor(public navCtrl: NavController, public navParams: NavParams,
              private ds: DataService,
              private parentService: ParentService,
              private schoolMailService: SchoolMailService) {
    this.user = this.ds.getUser();
    this.userId = this.user['userId'];
    if (navParams.get('isAdminMsg')) {
      this.isAdminMsg = this.navParams.get('isAdminMsg');
      if (!this.user['mainSchoolInfoUserId']) {
        this.ds.presentToast('No Admin Present For the School');
        this.navCtrl.pop();
      }
    }
   }

  ionViewDidEnter() {
    // this.messageData = this.receivedMessageData;
  }

  swipeFunction(event) {
    console.log(event.direction);
    if (this.isReceived  && event.direction === 2) {
      this.toggle('sent');
    } else if (!this.isReceived && event.direction === 4) {
      this.toggle('receive')
    }
  }

  ionViewWillEnter() {
    this.getInboxMsgs();
    this.getOutboxMsgs();
    this.isReceived=true;
    this.viewType = 'receive';
  }

  getInboxMsgs() {
    this.schoolMailService.getMessageThread('inbox', 'PERSONAL', this.userId, this.isAdminMsg)
      .subscribe( (data) => {
        this.receivedMessageData = data['content'];
        this.messageData = this.receivedMessageData;
      }, (error) => {
        console.log(error);
      });
  }

  getOutboxMsgs() {
    this.schoolMailService.getMessageThread('outbox', 'PERSONAL', this.userId, this.isAdminMsg)
      .subscribe( (data) => {
        this.sentMessageData = data['content'];
      }, (error) => {
        console.log(error);
      });
  }

  inboxCreatedBy(messageDTO) {
    for (var i = messageDTO.length-1; i>=0; i-- ) {
      if (messageDTO[i].toUserId === this.user['userId']) {
        return messageDTO[i].fromUserName;
      }
    }
  }

  outboxCreatedBy(messageDTO) {
    for (var i = messageDTO.length-1; i>=0; i-- ) {
      if (messageDTO[i].fromUserId === this.user['userId']) {
        return messageDTO[i].toUserName;
      }
    }
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad NoticeBoardPage');
  }


  showCompleteMessage(message: any) {
    if(message){
        this.navCtrl.push(MailDataPage, {msgData: message,
        msgType: 'direct'});
    }
  }
  segmentChanged($event) {
    this.toggle($event.value);
  }

  getBoldClass(message) {
    if ( !message.messageDTOs[message.messageDTOs.length - 1].read && this.isReceived  && message.messageDTOs[message.messageDTOs.length - 1].fromUserId !== this.userId ) {
      return true;
    }
    return false;
  }

  toggle(data) {
    this.viewType = data;
    if (data === 'receive') {
      this.isReceived = true;
      this.messageData = this.receivedMessageData;
    } else {
      this.isReceived = false;
      this.messageData = this.sentMessageData;
    }
  }

  composeNewMail() {
    this.navCtrl.push(ComposeMailPage, {
      mailSubject: '',
      isAdminMsg: this.isAdminMsg
    });
  }



}
