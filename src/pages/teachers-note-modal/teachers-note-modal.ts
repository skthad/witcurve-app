import { TeacherService } from './../../srvices/teacher.service';
import { Component } from '@angular/core';
import {IonicPage, NavController, NavParams, ViewController, LoadingController, ToastController} from 'ionic-angular';
import * as moment from 'moment';
import { stringify } from 'querystring';
import {DataService} from "../../srvices/data.service";

/**
 * Generated class for the TeachersNoteModalPage page.
 *
 * See https://ionicframework.com/docs/components/#navigation for more info on
 * Ionic pages and navigation.
 */

@IonicPage()
@Component({
  selector: 'page-teachers-note-modal',
  templateUrl: 'teachers-note-modal.html',
})
export class TeachersNoteModalPage {
  today: any;
  standardGrade: any;
  standardSection: any;
  sectionTime: any;
  diaryContent: "";
  date: any;
  dairyNote = 
    {
    name: "Daily Update",
    description: null,
    type: "DAILY_UPDATE",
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
  standard;
  scdId: number;
  data;
  isEditing;
  isClicked = false;
  course;
  courseContent;

  constructor(public navCtrl: NavController, public navParams: NavParams,
              private ds: DataService,
              private toastCtrl: ToastController,
              public viewCtrl: ViewController, public teacherService: TeacherService,
    public loadingCtrl: LoadingController ) {
    this.today = Date.now();
    this.date =  moment().format("YYYY-MM-DD");
    this.standard = this.navParams.get('standard');
    this.standardGrade = this.standard.grade;
    this.standardSection = this.standard.section;

    this.sectionTime = navParams.get('sectionTime');
    if (this.navParams.get('data')) {
      this.data = this.navParams.get('data');
      this.isEditing = true;
      this.diaryContent = this.data.description;
    }
    this.scdId = navParams.get('scdId');
    this.course = this.navParams.get('course');
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad TeachersNoteModalPage');
    console.log('today is ', moment().format("DD-MM-YYYY"));
  }

  ionViewDidEnter() {
    this.getCourseContent()
  }

  getCourseContent() {
    this.teacherService.getCourseContentsByCourse(this.course.id)
      .subscribe( (data) => {
        this.courseContent = data;
      }, (error) => {

      });
  }
  updateDiaryData()  {
    this.isClicked = true;
    this.data.description = this.diaryContent;
    this.teacherService.updateDailyEvent(this.data)
      .subscribe( (data) => {
        this.isClicked = false;
        this.loadingPage();
      }, (error) => {
        this.isClicked = false;
      });
  }

  postDiaryData() {
    if (this.isClicked) {
      return;
    }
    if (!this.diaryContent ) {
      this.ds.presentToast('The diary update cannot be empty');
      return
    }
    if (this.data) {
      this.updateDiaryData();
      return;
    }
    this.dairyNote.name = 'Daily Update test';
    this.dairyNote.description = this.diaryContent;
    this.dairyNote.date = this.date;
    this.dairyNote.scd.id = this.scdId;
    this.dairyNote.standardId = this.standard.id;
    // console.log()
    this.isClicked = true;
    this.teacherService.dailyUpdateService(this.dairyNote)
    .subscribe(
      (res) => {
        this.isClicked = false;
        this.loadingPage();
        console.log(res);
      }, (error) => {
        this.isClicked = false;
      }
    );
  }

  loadingPage() {
    let message = ''
    if (this.data) {
      message = 'Note Updated Successfully'
    } else {
      message = 'Note Posted Successfully'
    }
    let toaster = this.toastCtrl.create({
      message: message,
      duration: 1500,
      position: 'top'
    });
    toaster.present();
    this.navCtrl.pop();
  }

  selectContent(i) {
    this.courseContent[i].selected = !this.courseContent[i].selected;
  }

  close() {
    let dataChanged = [{dataUpdated: true}]
    console.log('close');
    this.viewCtrl.dismiss(dataChanged);
  }
}
