import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams } from 'ionic-angular';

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
  constructor(public navCtrl: NavController, public navParams: NavParams) {
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad LeaveletterPage');
  }

}
