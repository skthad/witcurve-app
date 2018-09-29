import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams } from 'ionic-angular';
import {NoticeBoardDetailsPage} from "../notice-board-details/notice-board-details";

/**
 * Generated class for the NoticeBoardPage page.
 *
 * See https://ionicframework.com/docs/components/#navigation for more info on
 * Ionic pages and navigation.
 */

@IonicPage()
@Component({
  selector: 'page-notice-board',
  templateUrl: 'notice-board.html',
})
export class NoticeBoardPage {
  noticeData = [
    // {
    //   title: 'Please dont let students to bring valuables - Principal 1',
    //   desc: 'School principal Mrcard-div.Balaji has announced in the school assembly that students are not allowed to bring any valuable items such as gold',
    //   postedBy: 'Teacher',
    //   imgUrl: '../assets/imgs/logo.png',
    // },
    {
      title: 'Please dont let students to bring valuables',
      desc: 'School principal Mr.Balaji has announced in the school assembly ' +
        'that students are not allowed to bring any valuable items such as gold as they can come into school',
      postedBy: 'Admin',
      imgUrl: null,
    }, {
      title: 'Schedule for Unit Test 1 is updated in Calender',
      desc: 'School principal Mr.Balaji has announced in the school assembly that students ' +
        'are not allowed to bring any valuable items such as gold',
      postedBy: 'Teacher',
      imgUrl: '',
    }, {
      title: 'Extracurricular activity for students',
      desc: 'School principal Mr.Balaji has announced in the school assembly that students ' +
        'are not allowed to bring any valuable items such as gold',
      postedBy: 'Teacher',
      imgUrl: '',
    }, {
      title: 'International Yoga celebration on 21st June, 2018',
      desc: 'School principal Mr.Balaji has announced in the school assembly that students ' +
        'are not allowed to bring any valuable items such as gold',
      postedBy: 'Teacher',
      imgUrl: '',
    }, {
      title: 'Academic session starts from 18th June, 2018',
      desc: 'School principal Mr.Balaji has announced in the school assembly that students ' +
        'are not allowed to bring any valuable items such as gold',
      postedBy: 'Teacher',
      imgUrl: '',
    }, {
      title: 'Please dont let students to bring valuables',
      desc: 'School principal Mr.Balaji has announced in the school assembly that students ' +
        'are not allowed to bring any valuable items such as gold',
      postedBy: 'Teacher',
      imgUrl: '',
    },
  ];

  constructor(public navCtrl: NavController, public navParams: NavParams) {
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad NoticeBoardPage');
  }


  showCompleteNotice(notice: any) {
    this.navCtrl.push(NoticeBoardDetailsPage, {noticeDetails: notice});
    console.log("On click of noticeDetails");
  }

}
