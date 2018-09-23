import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams, ViewController, ModalController } from 'ionic-angular';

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
  standardGrade: any;
  standardSection: any;
  sectionTime: any;
  announcementType = 'Select Type';
  announcementContent: any;
  selectedDate: any;
  syllabus = ['Number System','Algebra','Geometry','Trigonometry','Statistics','Number System','Algebra','Geometry','Trigonometry','Statistics','Number System','Algebra','Geometry','Trigonometry','Statistics','Number System','Algebra','Geometry','Trigonometry','Statistics'];
  constructor(public navCtrl: NavController, public navParams: NavParams, public viewCtrl: ViewController,public modalCtrl: ModalController) {
    this.today = Date.now();
    this.standardGrade = navParams.get('standardGrade');
    this.standardSection = navParams.get('standardSection');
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
