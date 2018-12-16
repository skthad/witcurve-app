import {IonicPage, NavParams} from "ionic-angular";
import {Component} from "@angular/core";

@IonicPage()
@Component({
  selector: 'note-board-details',
  templateUrl: 'notice-board-details.html',
})
export class NoticeBoardDetailsPage {
  noticeDetails: any;

  constructor(public navParams: NavParams) {
    this.noticeDetails  = this.navParams.get('noticeDetails');
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad NoticeBoardDetailsPage');
    /*Adding details locally*/
    this.noticeDetails = this.navParams.data.noticeDetails;
  }
}
