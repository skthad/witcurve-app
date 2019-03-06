import { TeacherService } from './../../srvices/teacher.service';
import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams } from 'ionic-angular';
import {Storage} from "@ionic/storage";
import {DataService} from "../../srvices/data.service";

/**
 * Generated class for the TMbAnnouncementsPage page.
 *
 * See https://ionicframework.com/docs/components/#navigation for more info on
 * Ionic pages and navigation.
 */

@IonicPage()
@Component({
  selector: 'page-t-mb-announcements',
  templateUrl: 't-mb-announcements.html',
})
export class TMbAnnouncementsPage {
  apps= 'subjectNote';
  assignmentsRes: any;
  testsRes: any;
  subjectNoteRes: any;
  user;
  wait;
  constructor(public navCtrl: NavController, public navParams: NavParams,
              private ds: DataService, private storage: Storage, public teacherService: TeacherService) {
    this.user = this.ds.getUser();
    this.wait = true;
    this.teacherService.getAWeekAssignmentsForStaff(this.user['termId']).subscribe((res) => {
      this.wait = false;
      if (res) {
        this.assignmentsRes = res;
        console.log('assignmentsRes', this.assignmentsRes);
      }
    });
    this.teacherService.getAWeekTestsForStaff(this.user['termId']).subscribe((res) => {
      if (res) {
        this.testsRes = res;
        console.log('testsRes', this.testsRes);
      }
    });
    this.teacherService.getOutboxSubjectNotes().subscribe((res) => {
      if (res) {
        this.subjectNoteRes = res;
        console.log('subjectNoteRes', this.subjectNoteRes);
      }
    })
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad TMbAnnouncementsPage');
  }

  swipeFunction(event) {
    console.log(event.direction);
    if (this.apps === 'subjectNote' && event.direction === 2) {
      this.apps = 'assignments';
    } else if (this.apps === 'assignments' ) {
      if ( event.direction === 2){
        this.apps = 'test';
      } else if (event.direction === 4) {
        this.apps = 'subjectNote';
      }
    } else if (this.apps === 'test' && event.direction === 4) {
      this.apps= 'assignments';
    }
  }

  showAnnouncements() {
    
  }
  showSubjectNotes() {
    console.log('showSubjectNotes');
  }
  showTests() {
    console.log('showTests');
  }
}
