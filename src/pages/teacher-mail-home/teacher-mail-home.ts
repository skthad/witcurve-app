import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams } from 'ionic-angular';
import { TPersonalMesssagePage } from '../t-personal-messsage/t-personal-messsage';

/**
 * Generated class for the TeacherMailHomePage page.
 *
 * See https://ionicframework.com/docs/components/#navigation for more info on
 * Ionic pages and navigation.
 */

@IonicPage()
@Component({
  selector: 'page-teacher-mail-home',
  templateUrl: 'teacher-mail-home.html',
})
export class TeacherMailHomePage {

  goToPage(requestType) {
    console.log('bad nad bad', requestType);
    if(requestType == 'personalMessage') {
      this.navCtrl.push(TPersonalMesssagePage);
    } else if(requestType == 'subjectNote') {
      this.navCtrl.push(TPersonalMesssagePage);
    }
  }
    
  constructor(public navCtrl: NavController, public navParams: NavParams) {
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad TeacherMailHomePage');
  }

}
