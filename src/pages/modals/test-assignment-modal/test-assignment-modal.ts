import { Component } from "@angular/core";
import { NavController, NavParams, ViewController } from "ionic-angular";
import {DataService} from "../../../srvices/data.service";
import * as moment from "moment";
import {NoticeService} from "../../../srvices/notice.service";
@Component({
  selector: 'test-assignment-modal',
  templateUrl: 'test-assignment-modal.html'
})

export class TestAssignmentModalPage {
  user;
  event;
  time;
  courseContents;
  ifmodalContentClicked = false;

  constructor( public navCtrl: NavController,
               public navParams: NavParams,
               private ds: DataService,
               private noticeService: NoticeService,
               public viewCtrl: ViewController) {

    this.user = this.ds.getUser();
    this.event = this.navParams.get('data');
    this.getCourseContentOfId();

  }

  getCourseContentOfId() {
    if (this.event && this.event.keywords && this.event.keywords.length > 0 && (this.event.type == 'TEST' || this.event.type == 'ASSIGNMENT')) {
     this.courseContents = this.event.keywords;
    } else {
      if (this.event.type == 'PERIODIC_TEST' && (!this.event.courseTeacher || !this.event.courseTeacher.course)) {
        this.courseContents = [];
        return
      }
      this.noticeService.getCourseContentByEvent(this.event.id)
        .subscribe((data) => {
          this.courseContents = data;
        }, (error) => {
          this.courseContents = [];
        });
    }
  }

  getTime(start) {
    return moment(start.slice(0,2) + ';' + start.slice(2, 4), 'HH:mm').format('hh:mm A');
  }

  getHeader() {
    switch(this.event.type) {
      case 'TEST':
        return 'TEST';
      case 'PERIODIC_TEST':
        return 'WEEKLY TEST';
      case 'ASSIGNMENT':
        return 'ASSIGNMENT';
    }
    return '';
  }
  getCourseName() {
    switch(this.event.type) {
      case 'TEST':
        return this.event.scd.courseTeacher.course.masterSubject;
      case 'PERIODIC_TEST':
        if (this.event.courseTeacher && this.event.courseTeacher.course && this.event.courseTeacher.course.masterSubject) {
          return this.event.name + ', ' + this.event.courseTeacher.course.masterSubject;
        } else {
          return this.event.name;
        }

      case 'ASSIGNMENT':
        return this.event.courseTeacher.course.masterSubject;
    }
    return '';
}





  closeModal(){
    this.viewCtrl.dismiss();
  }

  showModal() {
    this.ifmodalContentClicked = true
  }

  dismissModalClicked() {
    if (!this.ifmodalContentClicked) {
      this.dismissModal();
    }
    this.ifmodalContentClicked = false;
  }

  dismissModal() {
      this.viewCtrl.dismiss();
  }
}
