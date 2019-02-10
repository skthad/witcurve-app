import {Component, HostListener, ViewChild} from '@angular/core';
import {Content, MenuController, ModalController, NavController} from 'ionic-angular';
import {AnnouncementParent} from "../modals/announcement-parent/announcement-parent";
import {ParentDiaryService} from "../../srvices/parent-diary.service";
import * as moment from 'moment';
import {DataService} from "../../srvices/data.service";

@Component({
  selector: 'page-home',
  templateUrl: 'home.html'
})
export class HomePage {
  moment = moment;
  diaryDataList;
  dd;
  processedData = [];
  showST = false;
  lastDate;
  @ViewChild(Content) content: Content;
  user;
  constructor(public navCtrl: NavController,
              public modalCtrl : ModalController,
              private menuCtrl: MenuController,
              private ds: DataService,
              public pds: ParentDiaryService) {


  }

  ionViewWillEnter() {
    this.user = this.ds.getUser();
    this.getDiaryData();
    this.menuCtrl.enable(false, 'teacherMenu');
    this.menuCtrl.enable(true, 'parentMenu');
  }

  getDiaryData() {
    let date = new Date().toLocaleDateString('sv-SE');
    this.diaryDataList = this.pds.getDiaryData(this.user['studentId'], date).subscribe(
      (res) => {
        console.log(res);
        this.dd = res;
        this.processedData = this.processData(this.dd);
        console.log(this.processedData);
      }, (error) => {
        console.log(error);
      }
    );

  }

  ionViewDidLoad() {

  }

  getDailyUpdateText(data) {
    for (const d of data.data) {
      if (d.type === 'DAILY_UPDATE' || d.type === 'SCHOOL_EVENT' || (d.date !== d.createdDate.split('T')[0])) {
        return d.description;
      }
    }

    return 'No Update Posted.'
  }

  @HostListener('window:scroll', ['$event'])
  scrollHandler(event) {
    if (event.target.scrollTop/event.target.scrollHeight > 0.2) {
      this.showST = true;
    } else {
      this.showST = false;
    }
  }

  showAnnouncement() {
    let modalPage = this.modalCtrl.create(AnnouncementParent, {});
    modalPage.present();
    modalPage.onDidDismiss(() => {
      console.log("hello");
    })
  }

  onScroll() {
    console.log('scrolled!!');
  }

  scrollToTop() {
    document.getElementById('sticky-wrapper-0').scrollIntoView();
    console.log(this.content.scrollHeight);
  }

  formatTime(time) {
    const splitTime = time.match(/.{1,2}/g);
    let hr = parseInt(splitTime[0]);
    let subHr = hr;
    if (hr > 12) {
      subHr = hr - 12;
    }

    return (hr >= 12 ? subHr + ":" + splitTime[1] + " PM" : subHr + ":" + splitTime[1] + " AM");
  }

  processData(data) {
    this.formatTime("0940");
    let pd = [];
    let index = 0;
    let subIndex = 0;
    if (data.length > 0) {
      let date = data[0].date;
      let pId = data[0].scd ? data[0].scd.gsd.id : data[0].id;
      pd.push({
        date: date,
        formattedDate: moment(date).format("dddd, Do MMMM YYYY"),
        diaryData: [{pId: pId, data: [data[0]]}]
      });
      for (let i = 1; i < data.length; i++) {
        if (data[i].type !== 'DAILY_UPDATE') {
          continue;
        }
        if (date == data[i].date) {
          if (data[i].scd && data[i].scd.gsd && data[i].scd.gsd.id === pId) {
            pd[index].diaryData[subIndex].data.push(data[i]);
          } else {
            pd[index].diaryData.push({pId: data[0].scd ? data[0].scd.gsd.id : data[0].id, data: [data[i]]});
            pId = data[0].scd ? data[0].scd.gsd.id : data[0].id;
            subIndex++;
          }
        } else {
          subIndex = 0;
          pd.push({
            date: data[i].date,
            formattedDate: moment(data[i].date).format("dddd, Do MMMM YYYY"),
            diaryData: [{pId: data[0].scd ? data[0].scd.gsd.id : data[0].id, data: [data[i]]}]
          });
          date = data[i].date;
          pId = data[0].scd ? data[0].scd.gsd.id : data[0].id;
          index++;
        }
      }
    }

    return pd;
  }

}
