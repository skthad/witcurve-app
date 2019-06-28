import { Component } from '@angular/core';
import {IonicPage, LoadingController, NavController, NavParams, Platform, ToastController} from 'ionic-angular';
import { LeaveSubmitPage } from '../leave-submit/leave-submit';
import {DataService} from "../../srvices/data.service";
import {SchoolMailService} from "../../srvices/school-mail.service";
import {CalendarComponentOptions} from "ion2-calendar";
import {NoticeService} from "../../srvices/notice.service";
import {InAppBrowser, InAppBrowserEvent} from "@ionic-native/in-app-browser";
import {HomePage} from "../home/home";
import {TabsPage} from "../tabs/tabs";

/**
 * Generated class for the ApplyleavePage page.
 *
 * See https://ionicframework.com/docs/components/#navigation for more info on
 * Ionic pages and navigation.
 */

@IonicPage()
@Component({
  selector: 'page-payment',
  templateUrl: 'payments.html',
})
export class PaymentsPage {
  paymentsFor = [];
  mobileNumbers = ['Default'];
  subscriptionType = [
    'QUARTERLY', 'SEMI_ANNUALLY', 'ANNUALLY'
  ];
  user;
  index = 0;
  currentMobileNumber;
  options;
  orderId;
  callBackUrl;
  constructor(public navCtrl: NavController, public navParams: NavParams, public toastCtrl: ToastController,
              private noticeService: NoticeService,
              private loadingCtrl: LoadingController,
              private platform: Platform,
              private schoolMailService: SchoolMailService,
              private iab: InAppBrowser,
              private ds : DataService) {
    this.user = this.ds.getUser();
    if (this.user['subscriptionModel'] == 'STUDENT') {
      this.paymentsFor = ["School Payments - Coming soon", "App Subscription - coming soon"];
    } else {
      this.paymentsFor = ["School Payments - coming soon"];
    }
    this.mobileNumbers.push(this.user['mobileNumbers']);
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad ApplyleavePage');
  }

  paymentForSelected(i) {
    if (i == 0) {
      this.ds.presentToast('Payment coming soon.');
    } else {
      this.index = 1;
    }
  }

  mobileNumberSelected(mobileNumber) {
    if (mobileNumber == this.mobileNumbers[0]) {
      this.currentMobileNumber = '';
    } else {
      this.currentMobileNumber = mobileNumber;
    }
    this.index = 2;
  }

  subscriptionSelected(subcription) {
    this.noticeService.getPaymentDetails(this.user['studentId'], subcription, this.currentMobileNumber)
      .subscribe( (data) => {
        this.options = data;
        this.startPayment();
      }, (error) => {

      });
  }
  startPayment() {
    var params = '';
    for (var key in this.options) {
      if (this.options.hasOwnProperty(key)) {
        params += key + '=' + encodeURIComponent(this.options[key]) + '&';
        if (key == 'ORDER_ID') {
          this.orderId = this.options[key];
        }
        if (key == 'CALLBACK_URL') {
          this.callBackUrl = this.options[key];
        }
      }
    }

    params = params.substr(0, params.length-1);
    let bb;

    let url;
    const test = false;
    if (test) {
      url = 'https://securegw-stage.paytm.in/theia/processTransaction?';
    } else {
      url = 'https://securegw.paytm.in/theia/processTransaction?';
    }

    if (this.platform.is('android')) {
      bb = this.iab.create(url + params, '_blank', 'location=no,clearcache=yes,clearsessioncache=yes');
    }  else if (this.platform.is('ios')) {
      bb = this.iab.create(url + params, '_blank', 'location=no,clearcache=yes,clearsessioncache=yes');
    }
    // bb.on('loadstop')
    //   .subscribe( () => {
    //     bb.close();
    //   });
    bb.on('loadstart')
      .subscribe((ev: InAppBrowserEvent) => {
        console.log(ev);

        //https://securegw.paytm.in/theia/paytmCallback?ORDER_ID=1561659425703

        // https://securegw.paytm.in/theia/paytmCallback?ORDER_ID=1561659551004
        console.log(ev.url == ('https://securegw-stage.paytm.in/theia/paytmCallback?ORDER_ID=' + this.orderId));
        if (ev.url == this.callBackUrl) {
          console.log("----------------payment sucess");
          // loading.present();
          bb.close();
          // this.http.post(txnchecksum, ‘’,’’)
          let loader = this.loadingCtrl.create({content: 'verifying payment'});
          loader.present();
          this.noticeService.verifyPayment(this.orderId, true)
            .subscribe(data => {
              loader.dismiss();
              var respdata = data;
              if (data) {
                this.ds.presentToast('Payment verified, subscription extended');
                this.getUserContext();
              } else {
                this.ds.presentToast('Payment failure, try again later');
              }
              this.navCtrl.setRoot(TabsPage);
            }, error => {
              loader.dismiss();
              console.log(error);
            });
        }
      });
    // b.s

  }


  getUserContext() {
    this.schoolMailService.getUserContext()
      .subscribe( (data) => {
        this.ds.setUserDetails(data);
      }, (error) => {

      });
  }



}
