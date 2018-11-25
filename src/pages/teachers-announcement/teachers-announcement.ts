import { TeacherService } from './../../srvices/teacher.service';
import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams, ViewController, ModalController } from 'ionic-angular';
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
  announcementObject = 
    {
    name: "Daily Update",
    description: null,
    type: null,
    date: null,
    eventStartTime: null,
    eventEndTime: null,
    studentId: null,
    standardId: 1,
    staffId: null,
    grade: null,
    academicSessionId: null,
    scd: {
      id: null
    }
  };
  scdId: any;
  testData: any;
   // syllabus = ['Number System','Algebra','Geometry','Trigonometry','Statistics','Number System','Algebra','Geometry','Trigonometry','Statistics','Number System','Algebra','Geometry','Trigonometry','Statistics','Number System','Algebra','Geometry','Trigonometry','Statistics'];
  constructor(public navCtrl: NavController, public navParams: NavParams, public viewCtrl: ViewController,public modalCtrl: ModalController, public teacherService: TeacherService) {
    this.scdId = navParams.get('1');
    this.standardGrade = navParams.get('standardGrade');
    this.standardSection = navParams.get('standardSection');
    this.sectionTime = navParams.get('sectionTime');
    this.today =  moment().format("YYYY-MM-DD");
    console.log(`todays date is in announcement ${this.today}`);
  }

  postDiaryData() {
    this.announcementObject.name = 'Announcement';
    this.announcementObject.description = this.announcementContent;
    if(this.announcementType === 'Test') {
      this.announcementObject.name = 'TEST';
      this.announcementObject.date = this.selectedDate;
      this.announcementObject.description = this.announcementContent;
      this.announcementObject.standardId = this.scdId;

      this.testData = 	{
        name: 'TEST',
        description: this.announcementContent,
        type: 'ASSIGNMENT',
        date: 2018-10-17,
        eventStartTime: null,
        eventEndTime: null,
        studentId: null,
        standardId: 5,
        staffId: null,
        grade: null,
        academicSessionId: null,
        courseTeacher: {
          id: 4
        }
        }
    } else if (this.announcementType === 'HomeWork') {

    } else if (this.announcementType === 'Note') {

    }
    this.announcementObject.date = this.today;
    this.announcementObject.scd.id = this.scdId;
    // console.log()
    this.teacherService.dailyUpdateService(this.announcementObject)
    .subscribe(
      (res) => {
        // this.loadingPage();
        console.log(res);
      }
    );
    }

  ionViewDidLoad() {
    console.log('ionViewDidLoad TeachersAnnouncementPage');
  }

  close() {
    console.log('close');
    this.viewCtrl.dismiss();
  }
}
