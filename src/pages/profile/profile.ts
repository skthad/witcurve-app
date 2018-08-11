import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams } from 'ionic-angular';

/**
 * Generated class for the ProfilePage page.
 *
 * See https://ionicframework.com/docs/components/#navigation for more info on
 * Ionic pages and navigation.
 */

@IonicPage()
@Component({
  selector: 'page-profile',
  templateUrl: 'profile.html',
})
export class ProfilePage {
  studentName: string = 'Terminator II';
  classAndSection: string = '10th, A';
  dateOfBirth: string = 'XX/XX/XXXX';
  addmissionId: string = 'XXXXXXX';
  mobileNumber_1 = 9988998801;
  mobileNumber_2 = 9988998802;
  smsStatusMobile_1: boolean = true;
  smsStatusMobile_2: boolean = false;

  constructor(public navCtrl: NavController, public navParams: NavParams) {
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad ProfilePage');
  }

}
