import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams } from 'ionic-angular';
import { TeacherService } from '../../srvices/teacher.service';
import { TMessageThreadPage } from '../t-message-thread/t-message-thread';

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
  constructor(public navCtrl: NavController, public navParams: NavParams, public teacherService: TeacherService) {
    this.today = Date.now();
    console.log(this.today);
  }

  openMessageThread(threadId, fromUserName, fromUserId) {
    this.navCtrl.push(TMessageThreadPage , {threadId, fromUserName, fromUserId});
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad TPersonalMesssagePage');
  }

  ionViewWillEnter() {
    this.getInboxMsg();
    this.getOutboxMsg();
  }

  getInboxMsg() {
    this.teacherService.getPersonalMessageThreads('inbox').subscribe((res) => {
      console.log('response received', res);
      if(res) {
        this.resData = res;
        this.messagesData = this.resData.content;
        console.log(this.messagesData);
      }
    });
  }

  getOutboxMsg() {
    this.teacherService.getPersonalMessageThreads('outbox').subscribe((res) => {
      console.log('response received', res);
      if(res) {
        this.resData = res;
        this.messagesData = this.resData.content;
        console.log(this.messagesData);
      }
    });
  }
}
