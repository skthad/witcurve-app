import { TeacherService } from './../../srvices/teacher.service';
import { Component } from '@angular/core';

import {CalenderPage} from "../calender/calender-view";
import {SubjectsPage} from "../subjects/subjects";
import {NoticeBoardPage} from "../notice-board/notice-board";
import {AnalyticsPage} from "../analytics/analytics";
import {TeachersHomepagePage} from "../teachers-homepage/teachers-homepage";
import { TeacherClassesPage } from '../teacher-classes/teacher-classes';
import {Storage} from "@ionic/storage";

@Component({
  templateUrl: 'tabs-teacher.html'
})
export class TabsTeacherPage {

  tab1Root = TeachersHomepagePage;
  tab2Root = CalenderPage;
  tab3Root = AnalyticsPage;
  tab4Root = TeacherClassesPage;
  tab5Root = NoticeBoardPage;


  constructor( private teacherService: TeacherService, private storage: Storage) {
    // this.storage.set('my_token', data['id_token']);
      this.teacherService.authenticateWithoutOTP().subscribe(
        (data) => {
          this.storage.set('my_token', data['id_token']);
        }
      )
    }
}
