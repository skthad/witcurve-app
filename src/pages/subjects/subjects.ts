import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams } from 'ionic-angular';
import {SubjectDetailPage} from "../subject-detail/subject-detail";
import {DataService} from "../../srvices/data.service";

/**
 * Generated class for the SubjectsPage page.
 *
 * See https://ionicframework.com/docs/components/#navigation for more info on
 * Ionic pages and navigation.
 */

@IonicPage()
@Component({
  selector: 'page-subjects',
  templateUrl: 'subjects.html',
})
export class SubjectsPage {
  subjects = [{
    name: 'Maths',
    notes: 0,
  },
  {
    name: 'Science',
    notes: 2,
  },
  {
    name: 'English',
    notes: 0,
  },
  {
    name: 'Social Science',
    notes: 0,
  },
  ];
  teachersList;
  teacherMap;
  teacherMapWithId;
  user;
  badgeCount;
  courseId;

  constructor(public navCtrl: NavController, public navParams: NavParams,
              private ds: DataService) {
    if (navParams.get('courseId')) {
      this.courseId = parseInt(navParams.get('courseId'));
    }
    this.user = this.ds.getUser();
    this.teachersList = this.user.studentCourses;
    this.populateTeacher();
    this.subjectSelected(this.courseId);
    this.getData();
    this.ds.getUserObject()
      .subscribe( (data) => {
        this.user = data;
        this.getData();
      });
  }

  getData() {
    if (this.user && this.user.unreadCount) {
      this.badgeCount = this.user.unreadCount.PERSONAL + this.user.unreadCount.MEETING_REQUEST + this.user.unreadCount.BOARD_ADMIN;
    }
  }
  ionViewDidLoad() {
    console.log('ionViewDidLoad SubjectsPage');
  }

  ionViewWillEnter() {
    this.user = this.ds.getUser();
    this.teachersList = this.user.studentCourses;
    this.populateTeacher();
  }


  populateTeacher() {
    let map = new Map();
    for (let teacher of this.teachersList) {
      if (map.has(teacher.course.id)) {
        let mapArray =  map.get(teacher.course.id);
        mapArray.push(teacher);
        map.set(teacher.course.id, mapArray)
      } else {
        let mapArray = [];
        mapArray.push(teacher);
        map.set(teacher.course.id, mapArray)
      }
    }

    this.teacherMap = map;
    this.populateTeacherMapWithId();
  }

  populateTeacherMapWithId() {
    let map = new Map();
    for (let teacher of this.teachersList) {
      map.set(teacher.teacher.userId, teacher);
    }
    this.teacherMapWithId = map;
  }

  getMapEnteries() {
    return Array.from(this.teacherMap.entries());
  }

  subjectSelected(courseId) {
    if (this.teacherMap.get(courseId)) {
      this.navCtrl.push(SubjectDetailPage, {teacher: this.teacherMap.get(courseId)});
    }
  }

}
