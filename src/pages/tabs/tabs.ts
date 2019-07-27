import { Component } from '@angular/core';

import { HomePage } from '../home/home';
import {CalenderPage} from "../calender/calender-view";
import {SubjectsPage} from "../subjects/subjects";
import {NoticeBoardPage} from "../notice-board/notice-board";
import {AnalyticsPage} from "../analytics/analytics";
import {DataService} from "../../srvices/data.service";
import {AlertController, NavController, NavParams} from "ionic-angular";
import {PaymentsPage} from "../payments/payments";
import * as moment from "moment";
import {environment} from "../../environments/environment";
import {qR} from "@angular/core/src/render3";

@Component({
  templateUrl: 'tabs.html'
})
export class TabsPage {

  tab1Root = HomePage;
  tab2Root = CalenderPage;
  tab3Root = AnalyticsPage;
  tab4Root = SubjectsPage;
  tab5Root = NoticeBoardPage;
  enabled = true;
  tabbar: any;
  id;
  private onClickChangeCallback: () => void;
  alertOpen;
  constructor(private ds: DataService,
              private alertCtrl: AlertController,
              private navParams: NavParams,
              private navCtrl: NavController) {
    if (this.navParams.get('id')) {
      this.id = navParams.get('id');
    }
    this.ds.getUserObject().subscribe( (data) => {
      this.getData(data);
    });
    if (this.ds.getUser()) {
      let data = this.ds.getUser();
      this.getData(data);
    }
    // if ()
  }

  showValidityError() {

  }

  getData(data) {
    if (!data.student) {
      this.enabled = false;
      return
    }
    if ((data['subscriptionModel'] == 'STUDENT') && ((data.student.subscriptionEndDate && (moment().subtract(1, 'd') > moment(data.student.subscriptionEndDate))) || (!data.student.subscriptionEndDate))) {
      this.enabled = false;
    } else {
      this.enabled = true;
    }
    let endDate = data.student.subscriptionEndDate;
    if ((data['subscriptionModel'] == 'STUDENT') && ((endDate && (moment().subtract(1, 'd') > moment(endDate).subtract(5, 'd'))))) {
      let firstDate = moment().subtract(1, 'd');
      let secondDate = moment(endDate);
      let diff = secondDate.diff(firstDate, 'days');
      let unit = ' days ';
      if (diff  == 0) {
        diff = secondDate.diff(firstDate, 'hours');
        unit = ' hours ';
      }
      if (diff  == 0) {
        diff = secondDate.diff(firstDate, 'minutes');
        unit = ' minutes ';
      }
      if (diff < 0) {
        return
      }
      let alert = this.alertCtrl.create({
        title: diff +  unit + 'left.',
        message: 'Extend your subscription to get live updates about your pupil',
        enableBackdropDismiss: false, // <- Here! :)
        buttons: [{
          text: 'Later'
        }, {
          text: 'Now',
          handler: () => {
            this.navCtrl.push(PaymentsPage);
          }
        }
        ]
      });
      if (!this.alertOpen) {
        this.alertOpen = true;
        alert.present();
      }

      alert.onWillDismiss( () => {
        // this.alertOpen = false;
      });
    } else {
      // this.enabled = true;

    }

  }
  showToast() {
    if (!this.enabled) {
      setTimeout( () => {
        this.onClickChangeCallback = () => this.onClick();
        document.querySelectorAll('.tabbar.show-tabbar')[0].addEventListener("click", this.onClickChangeCallback, true);
      }, 0);
    }
  }

  ionViewDidEnter() {
    this.showToast()
  }

  ionViewWillLeave() {
    document.querySelectorAll('.tabbar.show-tabbar')[0].removeEventListener('click', this.onClickChangeCallback, true);
    // this.tabbar.removeEventListener('click', this.onClick(this));
  }

  onClick() {
    this.ds.presentToast('Subscription expired');
    setTimeout(() => {
      this.navCtrl.push(PaymentsPage);
    }, 1500);
  }


  ionViewDidLoad() {
    console.log('ionViewDidLoad TabsPage das');
    // this.showToast();
  }
}
