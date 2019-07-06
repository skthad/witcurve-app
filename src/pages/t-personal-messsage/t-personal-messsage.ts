import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams } from 'ionic-angular';
import { TeacherService } from '../../srvices/teacher.service';
import { TMessageThreadPage } from '../t-message-thread/t-message-thread';
import {DataService} from "../../srvices/data.service";
import {TComposeMailPage} from "../t-compose-mail/t-compose-mail";
import {forkJoin} from "rxjs/observable/forkJoin";

/**
 * Generated class for the TPersonalMesssagePage page.
 *
 * See https://ionicframework.com/docs/components/#navigation for more info on
 * Ionic pages and navigation.
 */

@IonicPage()
@Component({
  selector: 'page-t-personal-messsage',
  templateUrl: 't-personal-messsage.html',
})
export class TPersonalMesssagePage {
  messagesData: any;
  resData: any;
  today: any;
  user;
  viewType = 'received';
  receivedMessageData = [];
  sentMessageData = [];
  isAdminMsg;
  gettingData = false;

  constructor(public navCtrl: NavController,
              private ds: DataService,
              public navParams: NavParams, public teacherService: TeacherService) {
    this.today = Date.now();
    console.log(this.today);
    this.user = this.ds.getUser();
    if (this.navParams.get('isAdminMsg')) {
      this.isAdminMsg = this.navParams.get('isAdminMsg');
      if (!this.user['mainSchoolInfoUserId']) {
        this.ds.presentToast('No Admin Present For the School');
        this.navCtrl.pop();
      }
    }
  }

  openMessageThread(thread) {
    this.navCtrl.push(TMessageThreadPage, {thread});
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad TPersonalMesssagePage');
  }

  getClass(messages) {
    if (this.viewType == 'received')
      for (var i = messages.length - 1; i >= 0; i--) {
        if (messages[i].toUserId === this.user['userId'] && !messages[i].read) {
          return 'unread';
        }
      }
  }

// <ion-item [ngClass]="!message.read && message.messageDTOs[message.messageDTOs.length - 1].fromUserId !== user['userId'] ? 'unread' : 'read'" (click)="openMessageThread(message, message.id , message.messageDTOs[0].fromUserName, message.messageDTOs[0].fromUserId)" >


    ionViewWillEnter() {
    this.viewType = 'received';
    this.getInboxMsg();
    // this.getOutboxMsg();
  }

  swipeFunction(event) {
    console.log(event.direction);
    if (this.viewType === 'received' && event.direction === 2) {
      this.viewType = 'sent';
    } else if (this.viewType === 'sent' && event.direction === 4) {
      this.viewType = 'received';
    }
  }

  segmentChanged($event) {

    if ($event.value === 'received') {
      this.messagesData = this.receivedMessageData;
    } else {
      this.messagesData = this.sentMessageData;
    }
  }

  getInboxMsg() {
    forkJoin(
      this.teacherService.getPersonalMessageThreads(this.user['userId'], 'inbox', this.isAdminMsg),
      this.teacherService.getPersonalMessageThreads(this.user['userId'] , 'outbox', this.isAdminMsg)
    )
      .subscribe( ([res, res2]) => {
        this.receivedMessageData = [];
        this.gettingData = true;
        this.resData = res;
        for (let message of this.resData.content) {
          this.receivedMessageData.push(message);
        }
        this.messagesData = this.receivedMessageData;
        this.sentMessageData = [];
        this.resData = res2;
        for (let message of this.resData.content) {
          this.sentMessageData.push(message);
        }
      }, (error) => {

      });

  }




  getOutboxMsg() {
    this.teacherService.getPersonalMessageThreads(this.user['userId'] , 'outbox', this.isAdminMsg).subscribe((res) => {
      console.log('response received', res);
      this.sentMessageData = [];
      if(res) {


        console.log(this.messagesData);
      }
    }, (error) => {

    });
  }

  getArrowType(message) {
    // return 'both';
    let messages = message;
    let count = 0;
    for (let msg of messages.messageDTOs) {
      if (msg.fromUserId === this.user['userId']) {
        count++;
        messages.sent = true;
        break;
      }
    }

    for (let msg of messages.messageDTOs) {
      if (msg.toUserId === this.user['userId']) {
        count++;
        messages.received = true;
        break;
      }
    }

   let classStart =  '';
   let classEnd =  '';


    if (count == 2) {
      return classStart + 'wit-mail-innout' + classEnd;
    } else if (messages.sent) {
      return classStart + 'wit-mail-out' + classEnd;
    } else {
      return classStart + 'wit-mail-in' + classEnd;
    }

  }

  composeMail() {
    this.navCtrl.push(TComposeMailPage, {
      isAdminMsg: this.isAdminMsg
    });
  }
}
