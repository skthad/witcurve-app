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

  constructor(public navCtrl: NavController, public navParams: NavParams,
              private ds: DataService) {
    this.user = this.ds.getUser();
    this.teachersList = this.user.studentCourses;
    this.populateTeacher();

  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad SubjectsPage');
  }

  ionViewWillEnter() {

  }


  populateTeacher() {
    let map = new Map();
    for (let teacher of this.teachersList) {
      if (map.has(teacher.course.masterSubject)) {
        let mapArray =  map.get(teacher.course.masterSubject);
        mapArray.push(teacher);
        map.set(teacher.course.masterSubject, mapArray)
      } else {
        let mapArray = [];
        mapArray.push(teacher);
        map.set(teacher.course.masterSubject, mapArray)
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

  subjectSelected(teacher) {
    this.navCtrl.push(SubjectDetailPage, {teacher: this.teacherMap.get(teacher)});
  }

}
