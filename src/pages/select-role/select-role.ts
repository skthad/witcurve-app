import {IonicPage, MenuController, NavController, NavParams} from "ionic-angular";
import {Component, ViewChild} from "@angular/core";
import {LoginPage} from "../login/login";
import { Slides } from 'ionic-angular';
import {DataService} from "../../srvices/data.service";
import {log} from "util";
import {TabsTeacherPage} from "../tabs-teachers/tabs-teacher";
import {TabsPage} from "../tabs/tabs";

@IonicPage()
@Component({
  selector: 'select-role',
  templateUrl: 'select-role.html',
})
export class SelectRolePage {
  @ViewChild(Slides) slides: Slides;
  currentSlideIndex = 0;
  addingUser =false;

  constructor(public navCtrl: NavController,
              private navParams: NavParams,
              private menuCtrl: MenuController,
              private ds: DataService) {
      this.setSlides();

    this.menuCtrl.enable(false, 'teacherMenu');
    this.menuCtrl.enable(false, 'parentMenu');
      if (this.navParams.get('addingUser')) {
        this.addingUser = this.navParams.get('addingUser');
      }
  }

  setSlides() {
    let loginType = this.ds.getLoginType();
    if (loginType === 'Parent') {
      this.currentSlideIndex = 0;
    } else if (loginType === 'Teacher') {
      this.currentSlideIndex = 1;
    }
  }

  redirectToLogin() {
    this.navCtrl.push(LoginPage, {
      loginType: this.currentSlideIndex === 0 ? 'Parent' : 'Teacher',
      addingUser: this.addingUser
    });
  }

  slideChanged() {
    this.currentSlideIndex = this.slides.getActiveIndex();
    if (this.addingUser) {
      this.currentSlideIndex = 0;
    }
  }

  next() {
    this.slides.slideNext();
  }

  prev() {
    this.slides.slidePrev();
  }

  close() {
    this.navCtrl.setRoot(TabsPage);
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad SelectRolePage');
  }
}
