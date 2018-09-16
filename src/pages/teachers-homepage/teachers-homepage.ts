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
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad TeachersHomepagePage');
    console.log(this.myDate);
  }

  // openModalWithParams() {
  //   let myModal = this.modalCtrl.create(ModalPage, { 'myParam': this.myParam });
  //   myModal.present();
  // }

  openDiaryModal(sectionId, sectionTime) {
    let myModal = this.modalCtrl.create(TeachersNoteModalPage, { 'sectionId': sectionId, 'sectionTime': sectionTime });
    myModal.present();
    this.teacherService.getClassTeacherByTeacherId().subscribe(
      (res) => {
        console.log(res);
      }
    );
  }

  openAnnouncementModal(sectionId, sectionTime) {
    let announcementModal = this.modalCtrl.create(TeachersAnnouncementPage, { 'sectionId': sectionId, 'sectionTime': sectionTime });
    announcementModal.present();
  }

}
