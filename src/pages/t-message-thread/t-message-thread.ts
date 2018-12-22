import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams } from 'ionic-angular';
import { TeacherService } from '../../srvices/teacher.service';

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

  constructor(public navCtrl: NavController, public navParams: NavParams, public teacherService: TeacherService) {
    this.threadId = navParams.get('threadId');
    this.fromUserName = navParams.get('fromUserName');
    this.teacherService.getMessageThreadById(this.threadId).subscribe((res) => {
      if(res) {
        this.apiRes = res;
        this.apiRes_messageDTOs = this.apiRes.messageDTOs;
      }
    })
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad TMessageThreadPage');
  }

}
