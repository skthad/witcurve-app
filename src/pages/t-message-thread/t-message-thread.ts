import { TReplyMailPage } from './../t-reply-mail/t-reply-mail';
import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams, ModalController } from 'ionic-angular';
import { TeacherService } from '../../srvices/teacher.service';
import { TComposeMailPage } from '../t-compose-mail/t-compose-mail';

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

  constructor(public modalCtrl: ModalController, public navCtrl: NavController, public navParams: NavParams, public teacherService: TeacherService) {
    this.threadId = navParams.get('threadId');
    this.fromUserName = navParams.get('fromUserName');
    this.fromUserId = navParams.get('fromUserId');
    this.teacherService.getMessageThreadById(this.threadId).subscribe((res) => {
      if(res) {
        this.apiRes = res;
        this.apiRes_messageDTOs = this.apiRes.messageDTOs;
        this.apiRes_messageDTOs.forEach( (element) => {
          if(element.read == false) {
            this.teacherService.readMessageThread(element.id).subscribe((res) => {
              console.log(res);
            });
          }
        });
      }
    });
  }
  replyToMail(fromUserName, subject) {
      let myModal = this.modalCtrl.create(TReplyMailPage, { 
        threadId: this.threadId,
        replyToUserId: this.fromUserId,
        fromUserName: fromUserName,
        subject: subject
      });
      // { cssClass: "modal-wrapper" }
      myModal.present();
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad TMessageThreadPage');
  }

  ionViewWillEnter() {
    this.teacherService.getMessageThreadById(this.threadId).subscribe((res) => {
      if(res) {
        this.apiRes = res;
        this.apiRes_messageDTOs = this.apiRes.messageDTOs;
        this.apiRes_messageDTOs.forEach( (element) => {
          if(element.read == false) {
            this.teacherService.readMessageThread(element.id).subscribe((res) => {
              console.log(res);
            });
          }
        });
      }
    });
  }

}
