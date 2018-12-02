import {Component} from "@angular/core";
import {NavController, NavParams} from "ionic-angular";
import {GroupMessagesPage} from "./group-messages/group-messages";
import {DirectMessagesPage} from "./direct-messages/direct-messages";

@Component({
  selector: 'page-parent-mail',
  templateUrl: 'parent-mail.html'
})

export class ParentMailPage {
  messages = [{
    name: 'Direct Messages',
    notes: 3,
  },
    {
      name: 'Group Messages',
      notes: 1,
    },
    {
      name: 'Meeting Request',
      notes: 0,
    }
  ];

  constructor(public navCtrl: NavController, public navParams: NavParams) {
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad ParentMailPage');
  }

  messageSelected(message) {

    switch (message.name) {
      case 'Direct Messages':
        this.navCtrl.push(DirectMessagesPage);
        break;
      case 'Group Messages':
        this.navCtrl.push(GroupMessagesPage);
        break;
      case 'Meeting Request':
        // this.navCtrl.push();
        break;
    }
  }
}
