import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams, ToastController } from 'ionic-angular';
import { FormBuilder, Validators } from '@angular/forms';
import { TGlobalProvider } from '../../providers/t-global/t-global';
import { TeacherService } from '../../srvices/teacher.service';

/**
 * Generated class for the TReplyMailPage page.
 *
 * See https://ionicframework.com/docs/components/#navigation for more info on
 * Ionic pages and navigation.
 */

@IonicPage()
@Component({
  selector: 'page-t-syllabus',
  templateUrl: 't-syllabus.html',
})
export class TSyllabusPage {
  course;
  courseContent;
  constructor(public navCtrl: NavController, public navParams: NavParams, public teacherService: TeacherService, private toastCtrl: ToastController) {
    this.course = this.navParams.get('course');
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad TReplyMailPage');
  }

  ionViewWillEnter() {
    this.getCourseContent();
  }

  getCourseContent() {
    this.teacherService.getCourseContentsByCourse(this.course.id)
      .subscribe( (data) => {
        this.courseContent = data;
      }, (error) => {
      });
  }

}
