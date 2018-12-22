import { Component } from '@angular/core';

import { HomePage } from '../home/home';
import {CalenderPage} from "../calender/calender-view";
import {SubjectsPage} from "../subjects/subjects";
import {NoticeBoardPage} from "../notice-board/notice-board";
import {AnalyticsPage} from "../analytics/analytics";

@Component({
  templateUrl: 'tabs.html'
})
export class TabsPage {

  tab1Root = HomePage;
  tab2Root = CalenderPage;
  tab3Root = AnalyticsPage;
  tab4Root = SubjectsPage;
  tab5Root = NoticeBoardPage;


  constructor() {

  }
  ionViewDidLoad() {
    console.log('ionViewDidLoad TabsPage das');
  }
}
