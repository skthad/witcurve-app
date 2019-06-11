import { Component } from '@angular/core';

import { HomePage } from '../home/home';
import {CalenderPage} from "../calender/calender-view";
import {SubjectsPage} from "../subjects/subjects";
import {NoticeBoardPage} from "../notice-board/notice-board";
import {AnalyticsPage} from "../analytics/analytics";
import {DataService} from "../../srvices/data.service";
import {NavController} from "ionic-angular";
import {PaymentsPage} from "../payments/payments";
import * as moment from "moment";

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
  private onClickChangeCallback: () => void;

  constructor(private ds: DataService,
              private navCtrl: NavController) {
    this.ds.getUserObject().subscribe( (data) => {
      this.getData(data);
    });
    if (this.ds.getUser()) {
      let data = this.ds.getUser();
      this.getData(data);
    }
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
