import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams } from 'ionic-angular';
import {NoticeBoardDetailsPage} from "../notice-board-details/notice-board-details";
import {NoticeService} from "../../srvices/notice.service";
import {DataService} from "../../srvices/data.service";
import {InAppBrowser} from "@ionic-native/in-app-browser/ngx";

/**
 * Generated class for the NoticeBoardPage page.
 *
 * See https://ionicframework.com/docs/components/#navigation for more info on
 * Ionic pages and navigation.
 */
declare var paytm : any;
@IonicPage()
@Component({
  selector: 'page-notice-board',
  templateUrl: 'notice-board.html',
})
export class NoticeBoardPage {
  /*noticeData = [
    // {
    //   title: 'Please dont let students to bring valuables - Principal 1',
    //   desc: 'School principal Mrcard-div.Balaji has announced in the school assembly that students are not allowed to bring any valuable items such as gold',
    //   postedBy: 'Teacher',
    //   imgUrl: '../assets/imgs/logo.png',
    // },
    {
      name: 'Please dont let students to bring valuables',
      description: 'School principal Mr.Balaji has announced in the school assembly ' +
        'that students are not allowed to bring any valuable items such as gold as they can come into school',
      postedBy: 'Admin',
      imgUrl: null,
    }, {
      name: 'Schedule for Unit Test 1 is updated in Calender',
      description: 'School principal Mr.Balaji has announced in the school assembly that students ' +
        'are not allowed to bring any valuable items such as gold',
      postedBy: 'Teacher',
      imgUrl: '',
    }, {
      name: 'Extracurricular activity for students',
      description: 'School principal Mr.Balaji has announced in the school assembly that students ' +
        'are not allowed to bring any valuable items such as gold',
      postedBy: 'Teacher',
      imgUrl: '',
    }, {
      name: 'International Yoga celebration on 21st June, 2018',
      description: 'School principal Mr.Balaji has announced in the school assembly that students ' +
        'are not allowed to bring any valuable items such as gold',
      postedBy: 'Teacher',
      imgUrl: '',
    }, {
      name: 'Academic session starts from 18th June, 2018',
      description: 'School principal Mr.Balaji has announced in the school assembly that students ' +
        'are not allowed to bring any valuable items such as gold',
      postedBy: 'Teacher',
      imgUrl: '',
    }, {
      name: 'Please dont let students to bring valuables',
      description: 'School principal Mr.Balaji has announced in the school assembly that students ' +
        'are not allowed to bring any valuable items such as gold',
      postedBy: 'Teacher',
      imgUrl: '',
    },
  ];*/

  noticeData ;
  user;

  options;
  constructor(public navCtrl: NavController, public navParams: NavParams,
              private ds: DataService,
              private iab: InAppBrowser,
              private noticeService: NoticeService) {
    this.user = this.ds.getUser();
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad NoticeBoardPage');
    this.noticeService.getPaymentDetails(this.user['studentId'])
      .subscribe( (success) => {
        this.options = success;
        this.startPayment();

      }, (error) => {

      });
  }
  startPayment() {
    // var pageContent = '<html>' +
    //   '<head>' +
    //   '<title>Merchant Checkout Page</title>' +
    //   '</head><body>' +
    //   '<center><h1>Please do not refresh this page...</h1></center>' +
    //   '<form method=\'post\' action=\'https://securegw-stage.paytm.in/theia/processTransaction\' name=\'f1\'>';
    // // Object.ent
    // for (var key in this.options) {
    //   if (this.options.hasOwnProperty(key)) {
    //     pageContent +=       '<input type=\'hidden\' name=\'' +
    //       key +
    //       '\' value=\'' +
    //       this.options[key] +
    //       '\' >';
    //   }
    // }
    //

    //
    //   pageContent += '</form><script type=\'text/javascript\'>document.f1.submit();</script></body></html>';
    // var pageContentUrl = 'data:text/html:base64,' + btoa(pageContent);
    // let browser  = this.iab.create(pageContentUrl, '_blank', 'location=yes')
    // browser.show();
    // window.open(pageContent, '_blank', 'location=yes');


  //  naveen method
    var params = '';
    for (var key in this.options) {
      if (this.options.hasOwnProperty(key)) {
        params += key + '=' + this.options[key] + '&';
      }
    }
    params.substr(0, params.length-1);
    const b = this.iab.create("https://securegw-stage.paytm.in/theia/processTransaction?" + params, '_blank', 'location=no');
    // b.s

  }

  ionViewWillEnter() {
    this.user = this.ds.getUser();
    this.getStudentNotices();
  }

  getStudentNotices() {
    let startDate = this.user['termStartDate'];
    let dates = startDate.split('-');
    let newStartDate = new Date(dates[0], dates[1] - 1, dates[2]).toLocaleDateString('sv-SE');
    let endDate = new Date().toLocaleDateString('sv-SE');
    this.noticeService.getNotices(this.user['userId'], this.user['schoolInfoId'], newStartDate, endDate)
      .subscribe( (data) => {
        this.noticeData = data['content'];
      }, (error) => {
        this.noticeData = [];
      });
  }


  showCompleteNotice(notice: any) {
    this.navCtrl.push(NoticeBoardDetailsPage, {noticeDetails: notice});
    console.log("On click of noticeDetails");
  }

}
