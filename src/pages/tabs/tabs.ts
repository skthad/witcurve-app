import { Component } from '@angular/core';

import { ContactPage } from '../contact/contact';
import { HomePage } from '../home/home';
import {CalenderPage} from "../calender/calender";
import {SubjectsPage} from "../subjects/subjects";

@Component({
  templateUrl: 'tabs.html'
})
export class TabsPage {

  tab1Root = HomePage;
  tab2Root = CalenderPage;
  tab3Root = ContactPage;
  tab4Root = SubjectsPage;

  constructor() {

  }
}
