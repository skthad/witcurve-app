import { Component } from '@angular/core';
import {
  AlertController,
  IonicPage,
  LoadingController,
  NavController,
  NavParams,
  Platform,
  ToastController
} from 'ionic-angular';
import { LeaveSubmitPage } from '../leave-submit/leave-submit';
import {DataService} from "../../srvices/data.service";
import {SchoolMailService} from "../../srvices/school-mail.service";
import {CalendarComponentOptions} from "ion2-calendar";
import {NoticeService} from "../../srvices/notice.service";
import {InAppBrowser, InAppBrowserEvent} from "@ionic-native/in-app-browser";
import * as moment from "moment";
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
  subscriptionType = new Map();
  subscriptionPrice = [];
  subscriptionValidity = [];
  user;
  index = 0;
  currentMobileNumber = '';
  options;
  orderId;
  callBackUrl;
  modelForPayment;
  paymentSuccess;
  newUser;
  constructor(public navCtrl: NavController, public navParams: NavParams, public toastCtrl: ToastController,
              private noticeService: NoticeService,
              private loadingCtrl: LoadingController,
              private platform: Platform,
              private alertCtrl: AlertController,
              private schoolMailService: SchoolMailService,
              private iab: InAppBrowser,
              private ds : DataService) {
    this.user = this.ds.getUser();
    if (this.user['subscriptionModel'] == 'STUDENT') {
      this.paymentsFor = ["School Payments - Coming soon", "App Subscription - coming soon"];
      this.subscriptionType = this.user.institute['pricing'];
      this.populateSubscripionValues();
    } else {
      this.paymentsFor = ["School Payments - coming soon"];
    }
    this.mobileNumbers.push(this.user['mobileNumbers']);
  }

  populateSubscripionValues() {
    if (this.subscriptionType['QUARTERLY']) {
      this.subscriptionPrice.push(this.subscriptionType['QUARTERLY']);
      this.subscriptionValidity.push('QUARTERLY')
    }


    if (this.subscriptionType['SEMI_ANNUALLY']) {
      this.subscriptionPrice.push(this.subscriptionType['SEMI_ANNUALLY']);
      this.subscriptionValidity.push('SEMI_ANNUALLY')
    }

    if (this.subscriptionType['ANNUALLY']) {
      this.subscriptionPrice.push(this.subscriptionType['ANNUALLY']);
      this.subscriptionValidity.push('ANNUALLY')
    }

    // this.subscriptionPrice =  Object.keys(this.subscriptionType).map((key) => this.subscriptionType[key]);
    // this.subscriptionValidity =  Object.keys(this.subscriptionType).map((key) => key);
  }

  getFormattedDate(date) {
    return moment(date).format('Do MMM, YYYY');
  }

  getMonthsValues(subscriptionValidity)  {
    let months = '';
    switch (subscriptionValidity) {
      case 'ANNUALLY':
        months = 'Annually';
        break;
      case 'SEMI_ANNUALLY':
        months = 'Half-Yearly';
        break;
      case 'QUARTERLY':
        months = '3 months';
        break;
    }

    return months;
  }
  getDiscount(subscriptionValidity) {
    let discount = 0;
    switch (subscriptionValidity) {
      case 'ANNUALLY':
        discount = 1800- this.subscriptionType[subscriptionValidity];
        break;
      case 'SEMI_ANNUALLY':
        discount = 900- this.subscriptionType[subscriptionValidity];
        break;
      case 'QUARTERLY':
        discount = 450- this.subscriptionType[subscriptionValidity];
        break;
    }

    return discount;
  }
  getMaxPrice(subscriptionValidity)  {
    let maxPrice = '';
    switch (subscriptionValidity) {
      case 'ANNUALLY':
        maxPrice = '1800';
        break;
      case 'SEMI_ANNUALLY':
        maxPrice = '900';
        break;
      case 'QUARTERLY':
        maxPrice = '450';
        break;
    }

    return maxPrice;
  }
  setModelForPayment(subscriptionValidity) {
    this.modelForPayment = subscriptionValidity;
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad ApplyleavePage');
  }

  paymentForSelected(i) {
    if (i == 0) {
      this.ds.presentToast('School fee payments coming soon.');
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
  getMapValues() {
    return Array.from(this.subscriptionType.entries());
  }

  showALertBoxAndStartPayment() {
    let currentSubscriptionEndDate;
    if (this.user.subscriptionEndDate) {
      if (moment().subtract(1, 'd') > moment(this.user.subscriptionEndDate)) {
        currentSubscriptionEndDate = moment();
      } else {
        currentSubscriptionEndDate = moment(this.user.subscriptionEndDate);
      }
    } else {
      currentSubscriptionEndDate = moment();
    }
    let monthsToAdd = 0;
    if (this.modelForPayment == 'ANNUALLY') {
      monthsToAdd = 12;
    } else if (this.modelForPayment == 'SEMI_ANNUALLY') {
      monthsToAdd = 6;
    } else if (this.modelForPayment == 'QUARTERLY') {
      monthsToAdd = 3;
    }
    var futureDate = moment(currentSubscriptionEndDate).add(monthsToAdd, 'M').format('Do MMM, YYYY');
    let alert = this.alertCtrl.create({
      title: '',
      message: '<span class="font-16 color-black bold-font">Parenting at fingertips is future!!!</span><br>' + 'Extend your subscription till<br>' + '<span class="bold-font">' + futureDate + '</span>',
      cssClass: 'payment-alert-header',
      buttons: [{
        text: 'CONFIRM',
        handler: () => {
        this.subscriptionSelected();
        }
      }
      ]
    });
    alert.present();

  }

  subscriptionSelected() {
    this.noticeService.getPaymentDetails(this.user['studentId'], this.modelForPayment, this.currentMobileNumber)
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
    if (this.callBackUrl.toString().indexOf('https://securegw-stage.paytm.in/theia') > -1 ) {
      url = 'https://securegw-stage.paytm.in/theia/processTransaction?';
    } else if (this.callBackUrl.toString().indexOf('https://securegw.paytm.in/theia') > -1 ) {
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
                this.paymentSuccess = true;
                this.getUserContext();
              } else {
                this.paymentSuccess = false;
                this.ds.presentToast('Payment failure, please try again later');
              }
              this.index = 2;
              // this.navCtrl.setRoot(TabsPage);
            }, error => {
              this.index = 2;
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
        this.newUser = this.ds.getUser();
      }, (error) => {

      });
  }



}
