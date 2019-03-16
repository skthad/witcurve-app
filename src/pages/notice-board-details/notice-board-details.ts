import {IonicPage, LoadingController, NavController, NavParams} from "ionic-angular";
import {Component} from "@angular/core";
import {DataService} from "../../srvices/data.service";
import {NoticeService} from "../../srvices/notice.service";

@IonicPage()
@Component({
  selector: 'note-board-details',
  templateUrl: 'notice-board-details.html',
})
export class NoticeBoardDetailsPage {
  noticeDetails: any;
  user;
  edit: boolean = false;

  constructor(public navParams: NavParams,
              private noticeService: NoticeService,
              private navCtrl: NavController,
              private loadingCtrl: LoadingController,
              private ds: DataService) {
    this.noticeDetails  = this.navParams.get('noticeDetails');
    this.user = this.ds.getUser();
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad NoticeBoardDetailsPage');
    /*Adding details locally*/
    // this.noticeDetails = this.navParams.data.noticeDetails;
  }

  editEvent() {
    this.edit = true;
  }

  announce() {
    this.noticeDetails.createdBy = null;
    this.noticeDetails.createdDate = null;
    this.noticeDetails.lastModifiedBy = null;
    this.noticeDetails.lastModifiedDate = null;
    if (!this.noticeDetails.signature) {
      let signature = this.user['firstName'];
      if (this.user['middleName']) {
        signature += ' ' + this.user['middleName'];
      }
      if (this.user['lastName']) {
        signature += ' ' + this.user['lastName'];
      }
      this.noticeDetails.signature =  signature
    }
    this.noticeService.editNoticeByStaff(this.noticeDetails).subscribe( () => {
      let loading = this.loadingCtrl.create({content: 'Notice successfully edited.'});
      loading.present();
      this.navCtrl.pop();

      setTimeout( () => {
        loading.dismiss();
      }, 2000);
    }, () => {

    });
  }
}
