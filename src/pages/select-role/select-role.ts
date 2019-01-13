import {IonicPage, NavController, NavParams} from "ionic-angular";
import {Component, ViewChild} from "@angular/core";
import {LoginPage} from "../login/login";
import { Slides } from 'ionic-angular';
import {DataService} from "../../srvices/data.service";

@IonicPage()
@Component({
  selector: 'select-role',
  templateUrl: 'select-role.html',
})
export class SelectRolePage {
  @ViewChild(Slides) slides: Slides;
  currentSlideIndex = 0;

  constructor(public navCtrl: NavController,
              private ds: DataService) {
    this.ds.getLoginError().subscribe( () => {
      this.navCtrl.setRoot(SelectRolePage);
      this.ds.logout();
      this.navCtrl.popAll();
    });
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
