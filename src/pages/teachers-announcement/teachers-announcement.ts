import { TeacherService } from './../../srvices/teacher.service';
import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams, ViewController, ModalController, LoadingController } from 'ionic-angular';
import * as moment from 'moment';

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
  announcementObject: any;
  scdId: any;
  testData: any;
  standardId: any;
  courseName: any;
  homeWorkData: any;
  noteData: any;
  constructor(public navCtrl: NavController, public navParams: NavParams, public viewCtrl: ViewController,public modalCtrl: ModalController, public teacherService: TeacherService, public loadingCtrl: LoadingController) {
    this.scdId = navParams.get('scdId');
    this.courseName = navParams.get('courseName');
    this.standardId = navParams.get('standardId');
    this.standardGrade = navParams.get('standardGrade');
    this.standardSection = navParams.get('standardSection');
    this.sectionTime = navParams.get('sectionTime');
    this.today =  moment().format("YYYY-MM-DD");
    console.log(`todays date is in announcement ${this.today}`);
  }

  Announce() {
    if(this.announcementType === 'Test') {
      this.testData = 	{
        name: this.courseName,
        description: this.announcementContent,
        type: 'TEST',
        date: this.selectedDate,
        eventStartTime: null,
        eventEndTime: null,
        studentId: null,
        standardId: this.standardId,
        staffId: null,
        grade: null,
        academicSessionId: null,
        scd: {
          id: this.scdId
        }
        }
        this.announcementObject = this.testData;
    } else if (this.announcementType === 'HomeWork') {
      this.homeWorkData = {
        name: this.courseName,
        description: this.announcementContent,
        type: 'ASSIGNMENT',
        date: this.selectedDate,
        eventStartTime: null,
        eventEndTime: null,
        studentId: null,
        standardId: this.standardId,
        staffId: null,
        grade: null,
        academicSessionId: null,
        scd: {
          id: this.scdId
        }
        }
        this.announcementObject = this.homeWorkData;
    } else if (this.announcementType === 'Note') {
      this.noteData = {
        name: this.courseName,
        description: this.announcementContent,
        type: 'DAILY_UPDATE',
        date: this.today,
        eventStartTime: null,
        eventEndTime: null,
        studentId: null,
        standardId: this.standardId,
        staffId: null,
        grade: null,
        academicSessionId: null,
        scd: {
          id: this.scdId
        }
        }
        this.announcementObject = this.noteData;
    }
    console.log(this.announcementObject);
    this.postdata();
    }

  postdata() {
    this.teacherService.dailyUpdateService(this.announcementObject)
    .subscribe(
      (res) => {
        // this.loadingPage();
        console.log(res);
        if(res) {
          this.loadingPage();
        } else {
          console.log('error in posting data');
        }
      }
    );
  }
  
    ionViewDidLoad() {
    console.log('ionViewDidLoad TeachersAnnouncementPage');
  }

  loadingPage() {
    let loading = this.loadingCtrl.create({
      content: `${this.announcementType} Posted Successfully, Navigating back to homepage.`
    });

    loading.present();

    setTimeout(() => {
      this.navCtrl.pop();
    }, 1000);

    setTimeout(() => {
      loading.dismiss();
    }, 4000);
  }

  close() {
    console.log('close');
    this.viewCtrl.dismiss();
  }
}
