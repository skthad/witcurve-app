import { TeacherService } from './../../srvices/teacher.service';
import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams } from 'ionic-angular';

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

  constructor(public navCtrl: NavController, public navParams: NavParams, private teacherService: TeacherService) {
    this.teacherService.getStaffNotices().subscribe((data) => {
      if(data) {
        this.noticesRes = data;
        console.log('staff notices -> ', data);
      }
    })
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad TNoticeBoardPage');
  }

}
