import { Component } from "@angular/core";
import { NavController, NavParams, ViewController } from "ionic-angular";

@Component({
  selector: 'announcement-parent-component',
  templateUrl: 'announcement-parent.html'
})

export class AnnouncementParent {
  public badge: any;
  public count = 0;
  isParent: boolean = false;

  constructor( public navCtrl: NavController,
               public navParams: NavParams,
               public viewCtrl: ViewController) {

  }

  public closeModal(){
    this.viewCtrl.dismiss();
  }

  dismissModal() {
    this.viewCtrl.dismiss();
  }
}
