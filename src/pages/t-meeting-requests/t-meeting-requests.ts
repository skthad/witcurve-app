import { TeacherService } from './../../srvices/teacher.service';
import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams, Content } from 'ionic-angular';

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
  constructor(public navCtrl: NavController, public navParams: NavParams, public teacherService: TeacherService) {
    this.getMessages();
    this.teacherService.getOutboxMeetingRequests().subscribe((res) => {
      if (res) {
        this.sentRes = res;
        console.log('outbox meeting req res', this.sentRes);
      }
    });
  }

  getMessages() {
    this.teacherService.getMeetingRequestMessageThreads().subscribe((res) => {
      if (res) {
        this.ReceivedRes = res;
        console.log('inbox meeting req res', this.ReceivedRes);
        this.ReceivedRes.content.forEach((element) => {
          if (!element.read) {
            this.teacherService.readMessageThread(element.messageDTOs[0].id).subscribe((res) => {
              if (res) {
                console.log(res);
              }
            })
          }
        });
      }
    });
  }

  approve(message, index) {
    this.ReceivedRes.content[index].approveWait= true;
      let threadId = message.id
    this.teacherService.approveMeetingRequest(threadId).subscribe((res) => {
      this.getMessages();
      if (res) {
        console.log('approval res', res);
      }
    });
  }

  decline(message, index) {
    this.ReceivedRes.content[index].approveWait= true;
    let threadId = message.id

    this.teacherService.declineMeetingRequest(threadId).subscribe((res) => {
      this.getMessages();
      if (res) {
        console.log('approval res', res);
      }
    });
  }
  ionViewDidLoad() {
    console.log('ionViewDidLoad TMeetingRequestsPage');
  }

}
