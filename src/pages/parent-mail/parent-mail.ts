import {Component} from "@angular/core";
import {NavController, NavParams} from "ionic-angular";
import {GroupMessagesPage} from "./group-messages/group-messages";
import {DirectMessagesPage} from "./direct-messages/direct-messages";
import {SchoolMailService} from "../../srvices/school-mail.service";

@Component({
  selector: 'page-parent-mail',
  templateUrl: 'parent-mail.html'
})

export class ParentMailPage {
  messages = [{
    name: 'Direct Messages',
    notes: 0,
  },
    {
      name: 'Group Messages',
      notes: 0,
    },
    {
      name: 'Meeting Request',
      notes: 0,
    }
  ];



  constructor(public navCtrl: NavController, public navParams: NavParams,
              private schoolMailService: SchoolMailService) {
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad ParentMailPage');
  }

  ionViewWillEnter() {
    this.getMailCounts();
  }

  getMailCounts() {
    this.schoolMailService.getInboxCount()
      .subscribe( (data) => {
        console.log(data);
        this.messages[0].notes = data['PERSONAL'];
        if (data['SUBJECT_NOTE'] !==  null) {
          this.messages[1].notes = data['SUBJECT_NOTE']
        } else{
          this.messages[1].notes = 0;
        }
      }, (error) => {

      });
  }

  ionViewWillLeave() {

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
