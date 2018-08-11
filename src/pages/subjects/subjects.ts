import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams } from 'ionic-angular';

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
  subjectList = ['Maths', 'Science', 'English', 'Hindi', 'Sanskrit', 'Telugu', 'Social Science'];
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

  constructor(public navCtrl: NavController, public navParams: NavParams) {
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad SubjectsPage');
  }

  subjectSelected(subject) {

  }

}
