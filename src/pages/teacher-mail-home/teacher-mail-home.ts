import { TeacherService } from './../../srvices/teacher.service';
import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams } from 'ionic-angular';
import { TPersonalMesssagePage } from '../t-personal-messsage/t-personal-messsage';
import { TComposeMailPage } from '../t-compose-mail/t-compose-mail';

/**
 * Generated class for the TeacherMailHomePage page.
 *
 * See https://ionicframework.com/docs/components/#navigation for more info on
 * Ionic pages and navigation.
 */

@IonicPage()
@Component({
  selector: 'page-teacher-mail-home',
  templateUrl: 'teacher-mail-home.html',
})
export class TeacherMailHomePage {
  unreadData: any;
  personalMessageUnreadCount: any;
  subjectNoteUnreadCount: any;
  meetingRequestUnreadCount: any;

  goToPage(requestType) {
    console.log('bad nad bad', requestType);
    if(requestType == 'personalMessage') {
      this.navCtrl.push(TPersonalMesssagePage);
    } else if(requestType == 'subjectNote') {
      this.navCtrl.push(TPersonalMesssagePage);
    }
  }
    
  constructor(public navCtrl: NavController, public navParams: NavParams, public teacherService: TeacherService) {
    this.teacherService.inboxUnreadMessageCount().subscribe((res) => {
      console.log(res);
      if(res) {
        this.unreadData = res;
        console.log(res);
      }
      if(this.unreadData) {
        this.personalMessageUnreadCount = this.unreadData.PERSONAL;
        console.log(this.personalMessageUnreadCount);
        this.meetingRequestUnreadCount = this.unreadData.MEETING_REQUEST;
        this.subjectNoteUnreadCount = this.unreadData.SUBJECT_NOTE;
      }
    });
    
  }

  composeMail() {
    this.navCtrl.push(TComposeMailPage);
  }
  ionViewDidLoad() {
    console.log('ionViewDidLoad TeacherMailHomePage');
  }

  ionViewWillEnter() {
    this.teacherService.inboxUnreadMessageCount().subscribe((res) => {
      console.log(res);
      if(res) {
        this.unreadData = res;
        console.log(res);
      }
      if(this.unreadData) {
        this.personalMessageUnreadCount = this.unreadData.PERSONAL;
        console.log(this.personalMessageUnreadCount);
        this.meetingRequestUnreadCount = this.unreadData.MEETING_REQUEST;
        this.subjectNoteUnreadCount = this.unreadData.SUBJECT_NOTE;
      }
    });
  }

}
