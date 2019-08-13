import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams, ToastController } from 'ionic-angular';
import { FormBuilder, Validators } from '@angular/forms';
import { TGlobalProvider } from '../../providers/t-global/t-global';
import { TeacherService } from '../../srvices/teacher.service';
import {animate, state, style, transition, trigger} from "@angular/animations";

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
  animations: [
    trigger('openClose', [
      state('open', style({
        overflow: 'hidden',
        height: '*',
        width: '*'
      })),
      state('close',   style({
        opacity: '0',
        overflow: 'hidden',
        height: '0px',
        width: '0px'
      })),
      transition('open => close', animate('250ms ease-out')),
      transition('close => open', animate('250ms ease-in'))
    ])
  ]
})
export class TSyllabusPage {
  course;
  courseContent;
  courseContentParent = [];
  courseContentMap = new Map();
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
        this.populateCourseContent();
      }, (error) => {
      });
  }

  populateCourseContent() {
    for (let course of this.courseContent) {
      if (!course.parentContentId) {
        this.courseContentParent.push(course);
      } else {
        if (!this.courseContentMap.has(course.parentContentId)) {
          let array = [];
          array.push(course);
          this.courseContentMap.set(course.parentContentId, array);
        } else {
          let array = this.courseContentMap.get(course.parentContentId);
          array.push(course);
          this.courseContentMap.set(course.parentContentId, array);
        }
      }
    }
  }

  toggleSection(i) {
    this.courseContentParent[i].open = !this.courseContentParent[i].open;
  }

  getSubtopics(parentContentId) {
    return this.courseContentMap.get(parentContentId);
  }
}
