import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams } from 'ionic-angular';
import {ComposeMailPage} from "../parent-mail/compose-mail/compose-mail";

/**
 * Generated class for the SubjectDetailPage page.
 *
 * See https://ionicframework.com/docs/components/#navigation for more info on
 * Ionic pages and navigation.
 */

@IonicPage()
@Component({
  selector: 'page-subject-detail',
  templateUrl: 'subject-detail.html',
})
export class SubjectDetailPage {
  subjectName;
  teachers;

  constructor(public navCtrl: NavController, public navParams: NavParams) {
    this.teachers = this.navParams.get('teacher' );
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad SubjectDetailPage');
  }

  openDirectMsg(){
    this.navCtrl.push(ComposeMailPage, {recipient: this.teachers.teacher.userId});
  }

  opemMeetingRequest() {

  }

}
