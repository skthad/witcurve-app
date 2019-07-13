import {AlertController, IonicPage, LoadingController, NavController, NavParams} from "ionic-angular";
import {Component, ElementRef, ViewChild} from "@angular/core";
import {DataService} from "../../srvices/data.service";
import {NoticeService} from "../../srvices/notice.service";
import * as moment from "moment";
import {stringify} from "querystring";
import {TeacherService} from "../../srvices/teacher.service";

@IonicPage()
@Component({
  selector: 'edit-assignment-test',
  templateUrl: 'edit-assignment-test.html',
})
export class EditAssignmentTestPage {
  @ViewChild('myInput') myInput: ElementRef;
  // @ViewChild('datepicker') dateInput: ElementRef;
  messageDetails: any;
  user;
  edit: boolean = false;
  date;
  type;
  dateInput;
  today;
  error = null;
  scdsToShow;
  scdForTest;
  scdArray;
  isEdited = false;
  courseContents;
  constructor(public navParams: NavParams,
              private noticeService: NoticeService,
              private navCtrl: NavController,
              private alertCtrl: AlertController,
              private loadingCtrl: LoadingController,
              private ds: DataService) {
    this.messageDetails  = this.navParams.get('message');
    this.type = this.navParams.get('type');
    this.user = this.ds.getUser();
    this.date = moment(this.messageDetails.date).format('DD MMM YYYY');
    this.today = new Date().toLocaleDateString('sv-SE');
    this.scdArray = this.ds.getSlotCourseDetails();
    if (this.type === 'Test') {
      this.slotsToShow(true);
    }

    this.getCourseContentOfId();
  }

  getCourseContentOfId() {
    if (this.messageDetails.keywords && this.messageDetails.keywords.length > 0) {
     this.courseContents = this.messageDetails.keywords;
    } else {
      this.noticeService.getCourseContentByEvent(this.messageDetails.id)
        .subscribe((data) => {
          this.courseContents = data;
        }, (error) => {
          this.courseContents = [];
        });
    }
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad NoticeBoardDetailsPage');
    setTimeout( () => {
      this.resize();
      this.isEdited = false;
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
      message: 'Are you sure, you want to delete this ' + this.type + '??',
      buttons: [{
        text: 'NO',
        handler: () => {

        }
      },
        {
          text: 'YES',
          cssClass: 'red-color-button',
          handler: () => {
            this.noticeService.deleteNoticeByStaff(this.messageDetails.id)
              .subscribe( (data) => {
                this.showLoadingAndPopPage(this.type + ' successfully deleted.');
              }, (error) => {

              });
          }
        }
      ]
    });
    alert.present();
  }

  announce() {
    if (!this.isEdited) {
      this.ds.presentToast('The body has not been edited');
      return
    }
    if (this.error) {
      this.ds.presentToast(this.error);
      return
    }
    if (this.type === 'Test'  && !this.messageDetails.scd.id) {
      this.ds.presentToast('Slot cannot be left empty');
      return;
    }
    if (!this.messageDetails.name) {
      this.ds.presentToast('The notice header cannot be left empty.');
      return;
    }
    if (!this.messageDetails.description) {
      this.ds.presentToast('The notice description cannot be left empty.');
      return;
    }
    // this.messageDetails.createdBy = null;
    // this.messageDetails.createdDate = null;
    this.messageDetails.lastModifiedBy = null;
    this.messageDetails.lastModifiedDate = null;
    /*if (!this.messageDetails.signature) {
      let signature = this.user['firstName'];
      if (this.user['middleName']) {
        signature += ' ' + this.user['middleName'];
      }
      if (this.user['lastName']) {
        signature += ' ' + this.user['lastName'];
      }
      this.messageDetails.signature =  signature
    }*/
    this.noticeService.editNoticeByStaff(this.messageDetails, this.user['schoolInfoId']).subscribe( () => {
      this.showLoadingAndPopPage('Notice successfully edited.');

    }, () => {

    });
  }

  resize() {
    this.isEdited = true;
    this.myInput.nativeElement.style.height = this.myInput.nativeElement.scrollHeight + 'px';
  }


  showLoadingAndPopPage(msg) {
    let loading = this.loadingCtrl.create({content: msg});
    loading.present();
    this.navCtrl.pop().then(
      () => {
        this.navParams.get('resolve')(true);
      }
    );
    setTimeout( () => {
      loading.dismiss();
    }, 1000);

  }

  _keyPress(event: any) {
    const pattern = /^[0-9]*$/;
    let inputChar = String.fromCharCode(event.charCode);

    if (!pattern.test(inputChar)) {
      // invalid character, prevent input
      event.preventDefault();
    }
  }

  checkHoliday(selectedDate) {
    let holidays = this.user.holidayList;
    for (let holiday of holidays) {
      if (holiday.date === selectedDate) {
        return true;
      }
    }
    return false;
  }

  edited() {
    this.isEdited = true;
  }


  dateSelected() {
    this.isEdited = true;
    if (!this.messageDetails.date) {
      this.error = null;
      return;
    }
    let holiday = this.checkHoliday(this.messageDetails.date);
    if (holiday) {
      this.error = 'Selected date is a holiday';
      return;
    }
    if (moment(this.messageDetails.date).day() === 0) {
      this.error = 'Selected date is sunday';
      return;
    }
    if (this.type === 'Assignment') {
      this.error = null;
    }
    if (this.type === 'Test') {
      this.error = null;
      let count = 0;
      this.slotsToShow(false);

    }
  }

  slotsToShow(show) {
    this.scdsToShow = [];
    for (let scd of this.scdArray) {
      if ( scd.dayOfWeek === moment(this.messageDetails.date).format('dddd').toUpperCase() && scd.courseTeacher.id ===  this.messageDetails.scd.courseTeacher.id) {
        this.scdsToShow.push(scd);
      }
    }
    if (this.scdsToShow.length === 0) {
      this.error = 'You have no classes on ' + this.messageDetails.date;
    }
    if (this.scdsToShow.length === 1) {
      this.messageDetails.scd.id = this.scdsToShow[0].id;
    }

    if (this.scdsToShow.length > 1 && !show) {
      this.messageDetails.scd.id = null;
    }
  }

  getSlotTimings(gsd) {
    return moment(gsd.start.slice(0,2) + ';' + gsd.start.slice(2, 4), 'HH:mm').format('hh:mm A') +' - '  +
      moment(gsd.start.slice(0,2) + ';' + gsd.start.slice(2, 4), 'HH:mm').add(gsd.duration, 'minutes').format('hh:mm A');
  }
}
