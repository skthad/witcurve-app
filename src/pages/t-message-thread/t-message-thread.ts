import { TReplyMailPage } from './../t-reply-mail/t-reply-mail';
import {Component} from '@angular/core';
import { IonicPage, NavController, NavParams, ModalController } from 'ionic-angular';
import { TeacherService } from '../../srvices/teacher.service';
import { TComposeMailPage } from '../t-compose-mail/t-compose-mail';
import {DataService} from "../../srvices/data.service";

/**
 * Generated class for the TMessageThreadPage page.
 *
 * See https://ionicframework.com/docs/components/#navigation for more info on
 * Ionic pages and navigation.
 */

@IonicPage()
@Component({
  selector: 'page-t-message-thread',
  templateUrl: 't-message-thread.html',
})
export class TMessageThreadPage {
  threadId: any;
  apiRes: any;
  apiRes_messageDTOs: any;
  fromUserName: any;
  fromUserId: any;
  user;
  msgType;

  constructor(public modalCtrl: ModalController, public navCtrl: NavController,
              private ds: DataService, public navParams: NavParams, public teacherService: TeacherService) {
    this.user = this.ds.getUser();
    // this.threadId = navParams.get('threadId');
    // this.fromUserName = navParams.get('fromUserName');
    this.apiRes = this.navParams.get('thread');
    if (this.navParams.get('msgType')) {
      this.msgType = this.navParams.get('msgType');
    }
    this.threadId = this.apiRes.id;
    this.apiRes_messageDTOs = this.apiRes.messageDTOs;
    this.fromUserId = this.apiRes_messageDTOs[0].fromUserId;
    this.apiRes_messageDTOs.forEach( (element) => {
      if(element.read == false && element.toUserId === this.user['userId']) {
        this.teacherService.readMessageThread(element.id).subscribe((res) => {
          console.log(res);
        });
      }
    });
  }
  replyToMail(fromUserName, subject) {
      let myModal = this.modalCtrl.create(TReplyMailPage, { 
        threadId: this.threadId,
        replyToUserId: this.fromUserId,
        fromUserName: fromUserName,
        subject: subject,
        thread: this.apiRes
      });
      // { cssClass: "modal-wrapper" }
      myModal.present();
      myModal.onDidDismiss( (data) => {
        if (data) {
          this.apiRes = data.data;
          this.apiRes_messageDTOs = this.apiRes.messageDTOs;
        }
      })
  }


  ionViewDidLoad() {
    console.log('ionViewDidLoad TMessageThreadPage');
  }
  approve(message) {
    message.approveWait= true;
    let threadId = message.id;
    this.teacherService.approveMeetingRequest(threadId).subscribe((res) => {
      this.ds.presentToast('Meeting request has been approved');
      this.navCtrl.pop();

      if (res) {
        console.log('approval res', res);
      }
    }, () => {

    }, () => {
      message.approveWait = false;
    });
  }

  decline(message) {
    message.approveWait= true;
    let threadId = message.id;

    this.teacherService.declineMeetingRequest(threadId).subscribe((res) => {
      this.ds.presentToast('Meeting request has been declined');
        this.navCtrl.pop();
      if (res) {
        console.log('approval res', res);
      }
    }, () => {

    }, () => {
      message.approveWait = false;
    });
  }

  ionViewWillEnter() {
  }

}
