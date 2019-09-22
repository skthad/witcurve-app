import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams } from 'ionic-angular';
import {NoticeBoardDetailsPage} from "../notice-board-details/notice-board-details";
import {NoticeService} from "../../srvices/notice.service";
import {DataService} from "../../srvices/data.service";
import {InAppBrowser, InAppBrowserEvent} from "@ionic-native/in-app-browser";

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
  orderId;

  options;
  badgeCount;
  constructor(public navCtrl: NavController, public navParams: NavParams,
              private ds: DataService,
              private iab: InAppBrowser,
              private noticeService: NoticeService) {
    this.user = this.ds.getUser();
    this.getData();
    this.ds.getUserObject()
      .subscribe( (data) => {
        this.user = data;
        this.getData();
      });
  }

  getData() {
    if (this.user && this.user.unreadCount) {
      this.badgeCount = this.user.unreadCount.PERSONAL + this.user.unreadCount.MEETING_REQUEST + this.user.unreadCount.BOARD_ADMIN;
    }
  }
  ionViewDidLoad() {
    console.log('ionViewDidLoad NoticeBoardPage');
    // this.noticeService.getPaymentDetails(this.user['studentId'])
    //   .subscribe( (success) => {
    //     this.options = success;
    //     this.orderId = success['ORDER_ID'];
    //     this.startPayment();
    //   }, (error) => {
    //
    //   });
  }
  startPayment() {
    var params = '';
    for (var key in this.options) {
      if (this.options.hasOwnProperty(key)) {
        params += key + '=' + encodeURIComponent(this.options[key]) + '&';
        if (key == 'ORDER_ID') {
          this.orderId = this.options[key];
        }
      }
    }

    params = params.substr(0, params.length-1);
      let bb = this.iab.create("https://securegw-stage.paytm.in/theia/processTransaction?" + params, '_self', 'location=no');
      // bb.on('loadstop')
      //   .subscribe( () => {
      //     bb.close();
      //   });
      bb.on('loadstart')
        .subscribe((ev: InAppBrowserEvent) => {
          console.log(ev);
          console.log(ev.url == ('https://securegw-stage.paytm.in/theia/paytmCallback?ORDER_ID=' + this.orderId));
          if ((ev.url.indexOf('https://securegw-stage.paytm.in/theia/paytmCallback?ORDER_ID=')) > -1) {
            console.log("----------------payment sucess");
            // loading.present();
            bb.close();
            // this.http.post(txnchecksum, ‘’,’’)
            this.noticeService.verifyPayment(this.orderId, true)
              .subscribe(data => {
                var respdata = data;
                if (data) {
                  console.log('payment success verified');
                } else {
                  console.log('payment faillure');
                }
              }, error => {
                console.log(error);
              });
          }
        });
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
