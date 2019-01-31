import { TeacherService } from './../../srvices/teacher.service';
import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams } from 'ionic-angular';
import {DataService} from "../../srvices/data.service";
import {NoticeBoardDetailsPage} from "../notice-board-details/notice-board-details";
import {TCreateNoticePage} from "../t-create-notice/t-create-notice";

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
  noticeData = [];

  constructor(public navCtrl: NavController, public navParams: NavParams,
              private ds: DataService, private teacherService: TeacherService) {
    this.user = this.ds.getUser();
  }

  ionViewWillEnter() {
    this.user = this.ds.getUser();
    this.getStaffNotices();
  }

  getStaffNotices() {
    this.teacherService.getStaffNotices(this.user['termId']).subscribe((data) => {
      if(data) {
        this.noticesRes = data;
        this.noticeData  =data['content'];
        console.log('staff notices -> ', data);
      }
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

}
