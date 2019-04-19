import { TeacherService } from './../../srvices/teacher.service';
import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams } from 'ionic-angular';
import {DataService} from "../../srvices/data.service";
import {NoticeBoardDetailsPage} from "../notice-board-details/notice-board-details";
import {TCreateNoticePage} from "../t-create-notice/t-create-notice";
import {NoticeService} from "../../srvices/notice.service";

/**
 * Generated class for the TNoticeBoardPage page.
 *
 * See https://ionicframework.com/docs/components/#navigation for more info on
 * Ionic pages and navigation.
 */

@IonicPage()
@Component({
  selector: 'page-t-notice-board',
  templateUrl: 't-notice-board.html',
})
export class TNoticeBoardPage {
  noticesRes: any;
  user;
  noticeData;
  standardForClassTeacher;

  constructor(public navCtrl: NavController, public navParams: NavParams,
              private noticeService: NoticeService,
              private ds: DataService, private teacherService: TeacherService) {
    this.user = this.ds.getUser();
  }

  ionViewWillEnter() {
    this.user = this.ds.getUser();
    this.getStaffNotices();
    this.getStandardForClassTeacher()
  }

  getStaffNotices() {
    let startDate = this.user['termStartDate'];
    let dates = startDate.split('-');
    let newStartDate = new Date(dates[0], dates[1] - 1, dates[2]).toLocaleDateString('sv-SE');
    let endDate = new Date().toLocaleDateString('sv-SE');
    this.noticeService.getNotices(this.user['userId'],this.user['schoolInfoId'] , newStartDate, endDate).subscribe((data) => {
      if(data) {
        this.noticeData = data['content'];
        // this.noticeData  =data['content'];
        console.log('staff notices -> ', data);
      }
    }, (error1) => {
      this.noticeData = [];
    });

  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad TNoticeBoardPage');
  }
  showCompleteNotice(notice: any) {
    this.navCtrl.push(NoticeBoardDetailsPage, {noticeDetails: notice});
    console.log("On click of noticeDetails");
  }

  createNotice() {
    this.navCtrl.push(TCreateNoticePage);
  }

  getStandardForClassTeacher() {
    let teacherForClasses  = this.user['teacherForClasses'];
    this.standardForClassTeacher = [];
    for(let i= 0 ; i< teacherForClasses.length; i++) {
      if (teacherForClasses[i].classTeacherId === this.user['staffId']) {
        this.standardForClassTeacher.push(teacherForClasses[i]);
      }
    }
  }


}
