import {IonicPage, MenuController, NavController, NavParams, Platform} from "ionic-angular";
import {Component, ViewChild} from "@angular/core";
import {LoginPage} from "../login/login";
import { Slides } from 'ionic-angular';
import {DataService} from "../../srvices/data.service";
import {TabsPage} from "../tabs/tabs";
import {environment} from "../../environments/environment";

@IonicPage()
@Component({
  selector: 'select-role',
  templateUrl: 'select-role.html',
})
export class SelectRolePage {
  @ViewChild(Slides) slides: Slides;
  currentSlideIndex = 0;
  addingUser =false;
  subscription;
  schoolName;

  constructor(public navCtrl: NavController,
              private navParams: NavParams,
              private menuCtrl: MenuController,
              private platform: Platform,
              private ds: DataService) {
      this.setSlides();

    this.menuCtrl.enable(false, 'teacherMenu');
    this.menuCtrl.enable(false, 'parentMenu');
    this.schoolName = environment.name;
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

  redirectToLogin(index) {
    this.navCtrl.push(LoginPage, {
      loginType: !index ? 'Parent' : 'Teacher',
      addingUser: this.addingUser
    });
  }

  ionViewDidEnter(){
    this.subscription = this.platform.backButton
      .subscribe(()=>{
        if (!this.addingUser) {
          navigator['app'].exitApp();
        } else {
          this.close();
        }
      });
  }

  ionViewWillLeave(){
    this.subscription.unsubscribe(); }

  slideChanged() {
    this.currentSlideIndex = this.slides.getActiveIndex();
    if (this.addingUser) {
      this.currentSlideIndex = 0;
    } else if (this.currentSlideIndex == 2) {
      this.currentSlideIndex = 1;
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
