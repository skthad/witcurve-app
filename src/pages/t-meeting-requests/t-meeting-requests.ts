import { TeacherService } from './../../srvices/teacher.service';
import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams, Content } from 'ionic-angular';
import {DataService} from "../../srvices/data.service";
import {MeetingRequestPage} from "../parent-mail/meeting-request/meeting-request";
import * as moment from "moment";
import {MailDataPage} from "../parent-mail/mail-data/mail-data";
import {TMessageThreadPage} from "../t-message-thread/t-message-thread";

/**
 * Generated class for the TMeetingRequestsPage page.
 *
 * See https://ionicframework.com/docs/components/#navigation for more info on
 * Ionic pages and navigation.
 */

@IonicPage()
@Component({
  selector: 'page-t-meeting-requests',
  templateUrl: 't-meeting-requests.html',
})
export class TMeetingRequestsPage {
  requestType = 'received';
  ReceivedRes: any;
  sentRes: any;
  user;
  wait;
  networkCall = 0;
  constructor(public navCtrl: NavController,
              private ds: DataService,
              public navParams: NavParams, public teacherService: TeacherService) {
    this.user = this.ds.getUser();

  }

  ionViewWillEnter() {
    this.getReceivedMessages();
    this.getSentMessages();

  }
  getSentMessages() {
    this.teacherService.getOutboxMeetingRequests(this.user['userId']).subscribe((res) => {
      this.networkCall++;
      if (res) {
        this.sentRes = res;
        console.log('outbox meeting req res', this.sentRes);
      }
    });
  }

  getTime(time) {
    return moment(time, 'hhmm').format('hh:mm A');
  }

  swipeFunction(event) {
    console.log(event.direction);
    if (this.requestType === 'received' && event.direction === 2) {
      this.requestType = 'sent';
    } else if (this.requestType === 'sent' && event.direction === 4) {
      this.requestType = 'received';
    }
  }
  getReceivedMessages() {
    this.teacherService.getMeetingRequestMessageThreads(this.user['userId']).subscribe((res) => {
      this.networkCall++;
      if (res) {
        this.ReceivedRes = res;
        console.log('inbox meeting req res', this.ReceivedRes);
        /*this.ReceivedRes.content.forEach((element) => {
          element.messageDTOs.forEach((message) => {
            if (!message.read && message.toUserId == this.user['userId']) {
              this.teacherService.readMessageThread(message.id).subscribe((res) => {
                if (res) {
                  console.log(res);
                }
              });
            }
          });
        });*/
      }
    });
  }


  showCompleteMessage(message: any) {
    if(message && this.user['loginType'] == 'Parent'){
      this.navCtrl.push(MailDataPage, {msgData: message,
        msgType: 'meetingRequest'});
    } else if (message) {
        this.navCtrl.push(TMessageThreadPage, {thread: message,
          msgType: 'meetingRequest'});
    }
  }

  approve(message, index) {
    this.ReceivedRes.content[index].approveWait= true;
      let threadId = message.id;
    this.teacherService.approveMeetingRequest(threadId).subscribe((res) => {
      this.getReceivedMessages();
      if (res) {
        console.log('approval res', res);
      }
    });
  }

  decline(message, index) {
    this.ReceivedRes.content[index].approveWait= true;
    let threadId = message.id

    this.teacherService.declineMeetingRequest(threadId).subscribe((res) => {
      this.getReceivedMessages();
      if (res) {
        console.log('approval res', res);
      }
    });
  }
  ionViewDidLoad() {
    console.log('ionViewDidLoad TMeetingRequestsPage');
  }

  composeNewRequest() {
    this.navCtrl.push(MeetingRequestPage);
  }

  getBoldClass(message) {
    if ( !message.messageDTOs[message.messageDTOs.length - 1].read  && message.messageDTOs[message.messageDTOs.length - 1].fromUserId !== this.user.userId ) {
      return true;
    }
    return false;
  }

}
