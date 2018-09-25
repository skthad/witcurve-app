import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams, ModalController } from 'ionic-angular';
import { TeachersNoteModalPage } from '../teachers-note-modal/teachers-note-modal';
import { TeachersAnnouncementPage } from '../teachers-announcement/teachers-announcement';
import { TeacherService } from '../../srvices/teacher.service';
/**
 * Generated class for the TeachersHomepagePage page.
 *
 * See https://ionicframework.com/docs/components/#navigation for more info on
 * Ionic pages and navigation.
 */

@IonicPage()
@Component({
  selector: 'page-teachers-homepage',
  templateUrl: 'teachers-homepage.html',
})
export class TeachersHomepagePage {
  today: number;
  myDate: any;
  teacherSections: any = [] ;
  teacherDairyData: any;
  classesToday: any = [];
  allClassesByTeacher: any =[];
  dayOfTheWeek: string;
  constructor(public navCtrl: NavController, public navParams: NavParams, public modalCtrl: ModalController,
    public teacherService: TeacherService) {
    this.today = Date.now();
    this.teacherSections = [
      {
        sectionId: 'X-A',
        sectionTime: 'timeA',
        dairy_content: 'This is what the teacher will type. This is what the teacher will type. This is what the teacher will type. This is what the teacher will type. This is what the.',
        broadcast: ''
      },
      {
        sectionId: 'X-B',
        sectionTime: 'timeB',
        dairy_content: '',
        broadcast: ''
      },
      {
        sectionId: 'X-C',
        sectionTime: 'timeC',
        dairy_content: 'This is what the teacher will type. This is what the teacher will type. This is what the teacher will type. This is what the teacher will type. This is what the.',
        broadcast: ''
      }
    ];

    this.teacherDairyData = this.teacherService.getScdByTeacherAndTermId().subscribe(
      (res) => {
        console.log(res);
        this.allClassesByTeacher = res;
        // this.dayOfTheWeek = this.dayOfWeek();
        this.dayOfTheWeek = 'MONDAY';
        for(let i = 0 ; i < this.allClassesByTeacher.length ; i++ ) {
            if( this.allClassesByTeacher[i].dayOfWeek == this.dayOfTheWeek) {
                this.classesToday.push(this.allClassesByTeacher[i]);
            }
        }
        console.log(this.classesToday);      
      }
    );
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad TeachersHomepagePage');
    console.log(this.myDate);
  }

  // openModalWithParams() {
  //   let myModal = this.modalCtrl.create(ModalPage, { 'myParam': this.myParam });
  //   myModal.present();
  // }

  openDiaryModal(standardGrade, standardSection, sectionTime) {
    let myModal = this.modalCtrl.create(TeachersNoteModalPage, { 'standardGrade': standardGrade, 'standardSection': standardSection, 'sectionTime': sectionTime });
    myModal.present();
    this.teacherService.getClassTeacherByTeacherId().subscribe(
      (res) => {
        console.log(res);
      }
    );
  }

  dayOfWeek() {
    var d = new Date();
    var weekday = new Array(7);
    weekday[0] = "Sunday";
    weekday[1] = "Monday";
    weekday[2] = "Tuesday";
    weekday[3] = "Wednesday";
    weekday[4] = "Thursday";
    weekday[5] = "Friday";
    weekday[6] = "Saturday";

    return weekday[d.getDay()];
  }

  openAnnouncementModal(standardGrade, standardSection, sectionTime) {
    let announcementModal = this.modalCtrl.create(TeachersAnnouncementPage, { 'standardGrade': standardGrade, 'standardSection': standardSection, 'sectionTime': sectionTime });
    announcementModal.present();
  }

}
