import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams } from 'ionic-angular';
import { TeacherService } from '../../srvices/teacher.service';
import { TMessageThreadPage } from '../t-message-thread/t-message-thread';
import {DataService} from "../../srvices/data.service";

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
  count = 0;
  user;
  constructor(public navCtrl: NavController,
              private ds: DataService,
              public navParams: NavParams, public teacherService: TeacherService) {
    this.today = Date.now();
    console.log(this.today);
    this.user = this.ds.getUser();
  }

  openMessageThread(thread, threadId, fromUserName, fromUserId) {
    this.navCtrl.push(TMessageThreadPage , {thread, threadId, fromUserName, fromUserId});
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad TPersonalMesssagePage');
  }

  ionViewWillEnter() {
    this.messagesData = [];
    this.count =0;
    this.getInboxMsg();
    this.getOutboxMsg();
  }

  getInboxMsg() {
    this.teacherService.getPersonalMessageThreads('inbox').subscribe((res) => {
      console.log('response received', res);
      this.count++;
      if(res) {
        this.resData = res;
        for (let message of this.resData.content) {
          this.messagesData.push(message);
        }
        if (this.count == 2) {
          this.sortData();
        }
        console.log(this.messagesData);
      }
    }, (error) => {
      this.count++;
      if (this.count == 2) {
        this.sortData();
      }
    });
  }


  sortData() {
    this.messagesData.sort((a, b) => (a.lastModifiedDate < b.lastModifiedDate) ? 1 : -1)

  }

  getOutboxMsg() {
    this.teacherService.getPersonalMessageThreads('outbox').subscribe((res) => {
      console.log('response received', res);
      this.count++;
      if(res) {
        this.resData = res;
        for (let message of this.resData.content) {
          this.messagesData.push(message);
        }
        if (this.count == 2) {
          this.sortData();
        }
        console.log(this.messagesData);
      }
    }, (error) => {
      this.count++;
      if (this.count == 2) {
        this.sortData();
      }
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
}
