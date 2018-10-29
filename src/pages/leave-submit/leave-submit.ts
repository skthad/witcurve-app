import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams } from 'ionic-angular';

/**
 * Generated class for the LeaveSubmitPage page.
 *
 * See https://ionicframework.com/docs/components/#navigation for more info on
 * Ionic pages and navigation.
 */

@IonicPage()
@Component({
  selector: 'page-leave-submit',
  templateUrl: 'leave-submit.html',
})
export class LeaveSubmitPage {
  fromDate:any;
  toDate:any;
  leaveReason: any;
  reasonDetails: string;
  studentName: 'Mahendra Varma';
  constructor(public navCtrl: NavController, public navParams: NavParams) {
    this.fromDate = this.navParams.get('fromDate');
    this.toDate = this.navParams.get('toDate');
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad LeaveSubmitPage');
  }

  submit() {
    console.log('submit successful');
  }
}
