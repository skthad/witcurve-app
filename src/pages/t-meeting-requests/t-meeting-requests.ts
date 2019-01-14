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
    this.teacherService.getMeetingRequestMessageThreads().subscribe((res) => {
      if(res) {
        this.ReceivedRes = res;
        console.log('inbox meeting req res', this.ReceivedRes);
        this.ReceivedRes.content.forEach((element) => {
          this.teacherService.readMessageThread(element.messageDTOs[0].id).subscribe((res) => {
            if (res) {
              console.log(res);
            }
          })
        });
      }
    });
    this.teacherService.getOutboxMeetingRequests().subscribe((res) => {
      if(res) {
        this.sentRes = res;
        console.log('outbox meeting req res', this.sentRes);
      }
    });
  }

  approve(threadId) {
    this.teacherService.approveMeetingRequest(threadId).subscribe((res) => {
      if (res) {
        console.log('approval res', res);
        this.teacherService.getMeetingRequestMessageThreads().subscribe((res) => {
          if(res) {
            this.ReceivedRes = res;
            console.log('inbox meeting req res', this.ReceivedRes);
          }
        });
      }
    })
  }
  
  decline(threadId) {
    this.teacherService.declineMeetingRequest(threadId).subscribe((res) => {
      if (res) {
        console.log('approval res', res);
        this.teacherService.getMeetingRequestMessageThreads().subscribe((res) => {
          if(res) {
            this.ReceivedRes = res;
            console.log('inbox meeting req res', this.ReceivedRes);
          }
        });
      }
    })
  }
  ionViewDidLoad() {
    console.log('ionViewDidLoad TMeetingRequestsPage');
  }

}
