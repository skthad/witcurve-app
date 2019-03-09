import { Component } from "@angular/core";
import { NavController, NavParams, ViewController } from "ionic-angular";
import {DataService} from "../../../srvices/data.service";
import {Storage} from "@ionic/storage";
import {SelectRolePage} from "../../select-role/select-role";
import {TabsPage} from "../../tabs/tabs";
@Component({
  selector: 'switch-user',
  templateUrl: 'switch-user.html'
})

export class SwitchUserPage {
  public badge: any;
  public count = 0;
  isParent: boolean = false;
  availableUserArray;
  usersArray = [];
  currentUser;

  constructor( public navCtrl: NavController,
               public navParams: NavParams,
               private ds: DataService,
               private storage : Storage,
               public viewCtrl: ViewController) {

    this.usersArray = this.ds.getSavedUsersForSwitching();
    this.currentUser = this.ds.getUser();
  }

  populateLoggedUsers(){
    /*for (let user)
    this.availableUserArray.forEach((value, keys) => {
      this.usersArray.push(value);
    });*/
  }
  switchUser(user) {
    this.storage.set('my_token', user.token).then( () => {
      this.ds.switchUser(user);
      this.navCtrl.setRoot(TabsPage);
    })

  }

  addNewUser() {
    this.navCtrl.push(SelectRolePage, {
      addingUser: true
    })
  }



  closeModal(){
    this.viewCtrl.dismiss();
  }

  dismissModal() {
    this.viewCtrl.dismiss();
  }
}
