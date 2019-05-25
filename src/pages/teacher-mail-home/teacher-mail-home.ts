import { TeacherService } from './../../srvices/teacher.service';
import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams } from 'ionic-angular';
import { TPersonalMesssagePage } from '../t-personal-messsage/t-personal-messsage';
import { TComposeMailPage } from '../t-compose-mail/t-compose-mail';
import { TMbAnnouncementsPage } from '../t-mb-announcements/t-mb-announcements';
import { TMeetingRequestsPage } from '../t-meeting-requests/t-meeting-requests';
import {LeaveletterPage} from "../leaveletter/leaveletter";
import {DataService} from "../../srvices/data.service";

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
  adminMessageUnreadCount: any;
  meetingRequestUnreadCount: any;
  user;
  standardForClassTeacher = [];

  goToPage(requestType) {
    if(requestType == 'personalMessage') {
      this.navCtrl.push(TPersonalMesssagePage);
    } else if(requestType == 'announcements') {
      this.navCtrl.push(TMbAnnouncementsPage);
    } else if (requestType == 'meetingRequest') {
      this.navCtrl.push(TMeetingRequestsPage);
    } else if (requestType == 'adminMsg') {
      this.navCtrl.push(TPersonalMesssagePage, {
        isAdminMsg: true
      });
    }else if (requestType == 'studentLeave') {
      if (this.standardForClassTeacher.length > 0) {
        this.navCtrl.push(LeaveletterPage, {
          received: true
        });
      }
    }
  }
    
  constructor(public navCtrl: NavController, public navParams: NavParams,
              private ds: DataService, public teacherService: TeacherService) {
    this.user = this.ds.getUser();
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
        this.adminMessageUnreadCount = this.unreadData.BOARD_ADMIN;
      }
    });
    
  }


  getStandardForClassTeacher() {
    this.standardForClassTeacher = [];
    let teacherForClasses = this.user['teacherForClasses'];
    for (let i = 0; i < teacherForClasses.length; i++) {
      if (teacherForClasses[i].classTeacherId === this.user['staffId']) {
        this.standardForClassTeacher.push(teacherForClasses[i]);
      }
    }
  }

  composeMail() {
    this.navCtrl.push(TComposeMailPage);
  }
  ionViewDidLoad() {
    console.log('ionViewDidLoad TeacherMailHomePage');
  }

  ionViewWillEnter() {
    this.user = this.ds.getUser();
    this.getStandardForClassTeacher();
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
