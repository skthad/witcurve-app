import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams } from 'ionic-angular';

/**
 * Generated class for the TComposeMailPage page.
 *
 * See https://ionicframework.com/docs/components/#navigation for more info on
 * Ionic pages and navigation.
 */

@IonicPage()
@Component({
  selector: 'page-t-compose-mail',
  templateUrl: 't-compose-mail.html',
})
export class TComposeMailPage {
  mailType: any;
  classAndSection: any;
  selectedStudent: any;
  mailBody: any;
  constructor(public navCtrl: NavController, public navParams: NavParams) {
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad TComposeMailPage');
  }

}
