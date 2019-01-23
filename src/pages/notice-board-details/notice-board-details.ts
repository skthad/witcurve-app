import {IonicPage, NavParams} from "ionic-angular";
import {Component} from "@angular/core";
import {DataService} from "../../srvices/data.service";

@IonicPage()
@Component({
  selector: 'note-board-details',
  templateUrl: 'notice-board-details.html',
})
export class NoticeBoardDetailsPage {
  noticeDetails: any;
  user;

  constructor(public navParams: NavParams,
              private ds: DataService) {
    this.noticeDetails  = this.navParams.get('noticeDetails');
    this.user = this.ds.getUser();
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad NoticeBoardDetailsPage');
    /*Adding details locally*/
    this.noticeDetails = this.navParams.data.noticeDetails;
  }
}
