import { TeacherService } from './../../srvices/teacher.service';
import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams } from 'ionic-angular';
import {Storage} from "@ionic/storage";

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
  constructor(public navCtrl: NavController, public navParams: NavParams, private storage: Storage, public teacherService: TeacherService) {
    this.teacherService.getAWeekAssignmentsForStaff().subscribe((res) => {
      if (res) {
        this.assignmentsRes = res;
        console.log('assignmentsRes', this.assignmentsRes);
      }
    });
    this.teacherService.getAWeekTestsForStaff().subscribe((res) => {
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

  showAnnouncements() {
    
  }
  showSubjectNotes() {
    console.log('showSubjectNotes');
  }
  showTests() {
    console.log('showTests');
  }
}
