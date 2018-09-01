
import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams } from 'ionic-angular';
import { ApplyleavePage } from '../applyleave/applyleave';

/**
 * Generated class for the LeaveletterPage page.
 *
 * See https://ionicframework.com/docs/components/#navigation for more info on
 * Ionic pages and navigation.
 */

@IonicPage()
@Component({
  selector: 'page-leaveletter',
  templateUrl: 'leaveletter.html',
})
export class LeaveletterPage {
  submitedLetters = [
    {
      'date': '21-july-2018',
      'acknowledged': true
    },
    {
      'date': '25-july-2018',
      'acknowledged': false
    }
  ];
  applyleavePage:any = ApplyleavePage;
  constructor(public navCtrl: NavController, public navParams: NavParams) {
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad LeaveletterPage');
  }

  goToOtherPage(otherPage) {
    this.navCtrl.push(otherPage);
  }
}
