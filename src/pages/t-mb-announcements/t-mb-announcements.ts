import { TeacherService } from './../../srvices/teacher.service';
import { Component } from '@angular/core';
import {IonicPage, ModalController, NavController, NavParams} from 'ionic-angular';
import {Storage} from "@ionic/storage";
import {DataService} from "../../srvices/data.service";
import {EditAssignmentTestPage} from "../edit-assignment-test/edit-assignment-test";
import {TeachersAddEventPage} from "../teacher-add-event/teachers-add-event";
import * as moment from "../t-calandar/t-calendar";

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
              private modalCtrl: ModalController,
              private ds: DataService, private storage: Storage, public teacherService: TeacherService) {
    this.user = this.ds.getUser();
    this.wait = true;
    this.getAssignments();
    this.getTests();

    this.teacherService.getOutboxSubjectNotes().subscribe((res) => {
      if (res) {
        this.subjectNoteRes = res;
        console.log('subjectNoteRes', this.subjectNoteRes);
      }
    })
  }

  getAssignments() {
    this.teacherService.getAWeekAssignmentsForStaff(this.user['staffId'], this.user['termStartDate'], this.user['termEndDate']).subscribe((res) => {
      this.wait = false;
      if (res) {
        this.assignmentsRes = res;
        console.log('assignmentsRes', this.assignmentsRes);
      }
    }, (error) => {

    });
  }

  getTests() {
    this.teacherService.getAWeekTestsForStaff(this.user['staffId'], this.user['termStartDate'], this.user['termEndDate']).subscribe((res) => {
      if (res) {
        this.testsRes = res;
        console.log('testsRes', this.testsRes);
      }
    });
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

  openTest(message) {
    new Promise((resolve, reject) => {
      this.navCtrl.push(EditAssignmentTestPage, {
        resolve: resolve,
        message: message,
        type: 'Test'
      });
    }).then( data => {
      if(data) {
        this.getTests();
      }
    });

  }

  openAssignment(message) {
    new Promise((resolve, reject) => {
      this.navCtrl.push(EditAssignmentTestPage, {
        resolve: resolve,
        message: message,
        type: 'Assignment'
      });
    }).then( data => {
      if(data) {
        this.getAssignments();
      }
    });


  }
}
