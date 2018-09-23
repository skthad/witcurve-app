import { Component } from '@angular/core';

import {CalenderPage} from "../calender/calender-view";
import {SubjectsPage} from "../subjects/subjects";
import {NoticeBoardPage} from "../notice-board/notice-board";
import {AnalyticsPage} from "../analytics/analytics";
import {TeachersHomepagePage} from "../teachers-homepage/teachers-homepage";

@Component({
  templateUrl: 'tabs-teacher.html'
})
export class TabsTeacherPage {

  tab1Root = TeachersHomepagePage;
  tab2Root = CalenderPage;
  tab3Root = AnalyticsPage;
  tab4Root = SubjectsPage;
  tab5Root = NoticeBoardPage;


  constructor() {

  }
}
