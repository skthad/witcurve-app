import { TeacherService } from './../../srvices/teacher.service';
import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams, ViewController, LoadingController } from 'ionic-angular';
import * as moment from 'moment';
import { stringify } from 'querystring';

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
  diaryContent: any;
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
  scdId: number;

  constructor(public navCtrl: NavController, public navParams: NavParams, public viewCtrl: ViewController, public teacherService: TeacherService,
    public loadingCtrl: LoadingController ) {
    this.today = Date.now();
    this.date =  moment().format("YYYY-MM-DD");
    this.standardGrade = navParams.get('standardGrade');
    this.standardSection = navParams.get('standardSection');
    this.sectionTime = navParams.get('sectionTime');
    this.scdId = navParams.get('scdId');
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad TeachersNoteModalPage');
    console.log('today is ', moment().format("DD-MM-YYYY"));
  }

  postDiaryData() {
    this.dairyNote.name = 'Daily Update test';
    this.dairyNote.description = this.diaryContent;
    this.dairyNote.date = this.date;
    this.dairyNote.scd.id = this.scdId;
    // console.log()
    this.teacherService.dailyUpdateService(this.dairyNote)
    .subscribe(
      (res) => {
        this.loadingPage();
        console.log(res);
      }
    );
  }

  loadingPage() {
    let loading = this.loadingCtrl.create({
      content: 'Note Posted Successfully, Navigating back to homepage.'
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
    let dataChanged = [{dataUpdated: true}]
    console.log('close');
    this.viewCtrl.dismiss(dataChanged);
  }
}
