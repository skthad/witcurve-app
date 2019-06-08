import {AlertController, IonicPage, LoadingController, NavController, NavParams, ToastController} from "ionic-angular";
import {Component, ElementRef, ViewChild} from "@angular/core";
import {DataService} from "../../srvices/data.service";
import {NoticeService} from "../../srvices/notice.service";
import * as moment from "moment";
import {stringify} from "querystring";

@IonicPage()
@Component({
  selector: 'note-board-details',
  templateUrl: 'notice-board-details.html',
})
export class NoticeBoardDetailsPage {
  @ViewChild('myInput') myInput: ElementRef;
  noticeDetails: any;
  user;
  edit: boolean = false;
  date;
  dateForTeacher;
  isClicked  = false;

  constructor(public navParams: NavParams,
              private noticeService: NoticeService,
              private navCtrl: NavController,
              private toastCtrl: ToastController,
              private alertCtrl: AlertController,
              private loadingCtrl: LoadingController,
              private ds: DataService) {
    this.noticeDetails  = this.navParams.get('noticeDetails');
    this.user = this.ds.getUser();
    this.date = moment(this.noticeDetails.date).format('DD MMM YYYY');
    this.dateForTeacher = moment(this.noticeDetails.date).format('DD-MM-YYYY');
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad NoticeBoardDetailsPage');
    setTimeout( () => {
      this.resize();
    }, 0);
    /*Adding details locally*/
    // this.noticeDetails = this.navParams.data.noticeDetails;
  }

  editEvent() {
    this.edit = true;
  }

  deleteEvent() {
    let alert = this.alertCtrl.create({
      title: 'Delete?',
      message: 'Are you sure, you want to delete this notice??',
      buttons: [{
        text: 'NO',
        handler: () => {

        }
      },
        {
          text: 'YES',
          cssClass: 'red-color-button',
          handler: () => {
            this.noticeService.deleteNoticeByStaff(this.noticeDetails.id)
              .subscribe( (data) => {
                this.showLoadingAndPopPage('Notice successfully deleted.');
              }, (error) => {

              });
          }
        }
      ]
    });
    alert.present();
  }

  announce() {
    if (this.isClicked) {
      return
    }
    if (!this.noticeDetails.name) {
      this.ds.presentToast('The notice header cannot be left empty.');
      return;
    }
    if (!this.noticeDetails.description) {
      this.ds.presentToast('The notice description cannot be left empty.');
      return;
    }
    this.noticeDetails.createdBy = null;
    this.noticeDetails.createdDate = null;
    this.noticeDetails.lastModifiedBy = null;
    this.noticeDetails.lastModifiedDate = null;
    this.noticeDetails.date = moment().format('YYYY-MM-DD');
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
    this.isClicked = true;
    this.noticeService.editNoticeByStaff(this.noticeDetails, this.user['schoolInfoId']).subscribe( () => {
      this.isClicked = false;
      this.showLoadingAndPopPage('Notice successfully edited.');

    }, () => {
      this.isClicked = false;
    });
  }

  resize() {
    this.myInput.nativeElement.style.height = this.myInput.nativeElement.scrollHeight + 'px';
  }


  showLoadingAndPopPage(msg) {
    let toaster = this.toastCtrl.create({
      message: msg,
      duration: 1500,
      position: 'top'
    });
    toaster.present();
    this.navCtrl.pop();
  }
}
