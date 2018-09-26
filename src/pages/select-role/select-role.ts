import {IonicPage, NavController, NavParams} from "ionic-angular";
import {Component, ViewChild} from "@angular/core";
import {LoginPage} from "../login/login";
import { Slides } from 'ionic-angular';

@IonicPage()
@Component({
  selector: 'select-role',
  templateUrl: 'select-role.html',
})
export class SelectRolePage {
  @ViewChild(Slides) slides: Slides;
  currentSlideIndex = 0;

  constructor(public navCtrl: NavController) {
  }

  redirectToLogin() {
    this.navCtrl.push(LoginPage, {
      loginType: this.currentSlideIndex === 0 ? 'Parent' : 'Teacher'
    });
  }

  slideChanged() {
    this.currentSlideIndex = this.slides.getActiveIndex();
  }

  next() {
    this.slides.slideNext();
  }

  prev() {
    this.slides.slidePrev();
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad SelectRolePage');
  }
}
