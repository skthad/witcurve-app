import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams, ViewController } from 'ionic-angular';

/**
 * Generated class for the TeachersAnnouncementPage page.
 *
 * See https://ionicframework.com/docs/components/#navigation for more info on
 * Ionic pages and navigation.
 */

@IonicPage()
@Component({
  selector: 'page-teachers-announcement',
  templateUrl: 'teachers-announcement.html',
})
export class TeachersAnnouncementPage {
  myParam: any;
  today: any;
  sectionId: any;
  sectionTime: any;
  announcementType: any  = 'Test';
  announcementContent: any;

  constructor(public navCtrl: NavController, public navParams: NavParams, public viewCtrl: ViewController) {
    this.today = Date.now();
    this.sectionId = navParams.get('sectionId');
    this.sectionTime = navParams.get('sectionTime');
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad TeachersAnnouncementPage');
  }

  close() {
    console.log('close');
    this.viewCtrl.dismiss();
  }
}
