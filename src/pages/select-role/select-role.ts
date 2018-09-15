import {IonicPage, NavController, NavParams} from "ionic-angular";
import {Component} from "@angular/core";
import {LoginPage} from "../login/login";

@IonicPage()
@Component({
  selector: 'select-role',
  templateUrl: 'select-role.html',
})
export class SelectRolePage {

  isParent = true;

  constructor(public navCtrl: NavController) {
  }

  redirectToLogin() {
    this.navCtrl.push(LoginPage, {
      loginType: this.isParent ? 'Parent' : 'Teacher'
    });
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad SelectRolePage');
  }
}
