import { Component } from '@angular/core';
import {TeachersHomepagePage} from "../teachers-homepage/teachers-homepage";
import { TeacherClassesPage } from '../teacher-classes/teacher-classes';
import { TeacherMailHomePage } from '../teacher-mail-home/teacher-mail-home';
import { TNoticeBoardPage } from '../t-notice-board/t-notice-board';
import { TCalendarPage } from '../t-calandar/t-calendar';

@Component({
  templateUrl: 'tabs-teacher.html'
})
export class TabsTeacherPage {

  tab1Root = TeachersHomepagePage;
  tab2Root = TCalendarPage;
  tab3Root = TeacherMailHomePage;
  tab4Root = TeacherClassesPage;
  tab5Root = TNoticeBoardPage;


  constructor() {
    }
}
