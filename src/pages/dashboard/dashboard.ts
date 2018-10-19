import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams } from 'ionic-angular';
import {SelectRolePage} from "../select-role/select-role";
import {TabsPage} from "../tabs/tabs";

/**
 * Generated class for the DashboardPage page.
 *
 * See https://ionicframework.com/docs/components/#navigation for more info on
 * Ionic pages and navigation.
 */

@IonicPage()
@Component({
  selector: 'page-dashboard',
  templateUrl: 'dashboard.html',
})
export class DashboardPage {

  constructor(public navCtrl: NavController, public navParams: NavParams) {
  }

  ionViewWillEnter() {
    this.navCtrl.push(SelectRolePage);
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad DashboardPage das');
  }

}
