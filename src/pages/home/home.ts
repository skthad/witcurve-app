import {Component, HostListener, ViewChild} from '@angular/core';
import {Content, MenuController, ModalController, NavController} from 'ionic-angular';
import {AnnouncementParent} from "../modals/announcement-parent/announcement-parent";
import {ParentDiaryService} from "../../srvices/parent-diary.service";
import * as moment from 'moment';
import {DataService} from "../../srvices/data.service";
import {EventService} from "../../srvices/event.service";
import {forkJoin} from "rxjs/observable/forkJoin";
import {SchoolMailService} from "../../srvices/school-mail.service";
import {PaymentsPage} from "../payments/payments";
import {CustomAnalyticsService} from "../../srvices/custom-analytics.service";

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
  doRefresher =true;
  lastDate;
  @ViewChild(Content) content: Content;
  user;
  examsData;
  today;
  wait = false;
  loadMore = true;
  enabled = true;
  badgeCount;

  constructor(public navCtrl: NavController,
              public modalCtrl: ModalController,
              private menuCtrl: MenuController,
              private caService: CustomAnalyticsService,
              private ds: DataService,
              private schoolMailService: SchoolMailService,
              public pds: ParentDiaryService) {


    this.menuCtrl.enable(false, 'teacherMenu');
    this.menuCtrl.enable(true, 'parentMenu');
    let date = new Date();
    this.today = moment(date);
    this.ds.getUserObject().subscribe( (data) => {
      this.getData(data);
    });
    if (this.ds.getUser()) {
      let data = this.ds.getUser();
      this.getData(data);
    }
  }

  ionViewWillEnter() {

    this.menuCtrl.enable(false, 'teacherMenu');
    this.menuCtrl.enable(true, 'parentMenu');
    this.user = this.ds.getLoggingUser();
    this.getUserContext();
    // this.getDiaryData();
    this.getExamCourseDetails(false);
  }

  onClick() {
    this.ds.presentToast('Subscription expired');
    setTimeout(() => {
      this.navCtrl.push(PaymentsPage);
    }, 1500);
  }

  doRefresh(event) {
    if (!this.enabled) {
      event.complete();
      this.onClick();
      return
    }
    console.log('Begin async operation');
    let date = new Date();
    this.today = moment(date);
    this.getUserContext();
    this.getExamCourseDetails(false, event);

  }

  getData(data) {
    // data.subscriptionEndDate = '2019-06-15';
    if (data && data.unreadCount) {
      this.badgeCount = data.unreadCount.PERSONAL + data.unreadCount.MEETING_REQUEST + data.unreadCount.BOARD_ADMIN;
    }
    if (!data.student) {
      this.enabled = false;
      return
    }
    if ((data['subscriptionModel'] == 'STUDENT') && ((data.student.subscriptionEndDate && (moment().subtract(1, 'd') > moment(data.student.subscriptionEndDate))) || (!data.student.subscriptionEndDate))) {
      this.enabled = false;
    } else {
      this.enabled = true;
    }
  }

  getUserContext() {
    this.schoolMailService.getUserContext()
      .subscribe( (data) => {
        this.ds.setUserDetails(data);
      }, (error) => {

      });
  }

  getDiaryData() {
    let date = new Date().toLocaleDateString('sv-SE');
    this.diaryDataList = this.pds.getDiaryData(this.user['studentId'], '2019-01-12').subscribe(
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

  ionViewDidEnter() {
    this.caService.trackView('Diary');
  }

  ionViewDidLoad() {

  }

  getDailyUpdateText(data) {
    // for (const d of data.data) {
      if (data.type === 'DAILY_UPDATE' || data.type === 'SCHOOL_EVENT' || (data.date !== data.createdDate.split('T')[0])) {
        return data.description;
      }
    // }

    return 'No Update Posted.'
  }

  @HostListener('window:scroll', ['$event'])
  scrollHandler(event) {
    if (event.target.scrollTop == 0) {
      this.doRefresher = true;
    } else {
      this.doRefresher = false;
    }
    if (event.target.scrollTop / event.target.scrollHeight > 0.2) {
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

  onScrollDown() {
    // this.getExamCourseDetails();
  }

  onScrollUp() {
    console.log('up');
  }

  scrollToTop() {
    document.getElementById('sticky-wrapper-0').scrollIntoView();
    console.log(this.content.scrollHeight);
  }

  formatTime(time) {
   return  moment(time.start, 'HHmm').format('hh:mm A') + ' - '+ moment(time.start, 'HHmm').add(time.duration, 'minutes').format('hh:mm A')
  }

  processData(data) {
    // this.formatTime("0940");
    let pd = [];
    let index = 0;
    let subIndex = 0;
    let pId;
    let p = 0;
    let date;
    for (let res of  data) {
      p++;
      if (res.type === 'DAILY_UPDATE') {
        date = res.date;
        pId = res.scd ? res.scd.gsd.id : res.id;
        pd.push({
          date: date,
          formattedDate: moment(date).format("dddd, Do MMMM YYYY"),
          diaryData: [{pId: pId, data: [res]}]
        });
        break;
      }
    }
    if (data.length > 0) {

      for (let i = p; i < data.length; i++) {
        if (data[i].type !== 'DAILY_UPDATE') {
          continue;
        }
        if (data[i].date) {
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

  ionViewWillLeave() {
    this.processedData = [];
    this.today = moment(new Date());

  }

  getExamCourseDetails(isLoadMoreClicked: Boolean, event?) {
    if (!this.loadMore && !event) {
      return;
    }
    if (!this.enabled && isLoadMoreClicked) {
      this.onClick();
      return
    }
    if (!this.enabled && !isLoadMoreClicked) {
      return
    }
    if (this.ds.getUser()) {
      this.user = this.ds.getUser();
    }
    let sessionStartDate = this.user['sessionStartDate'];
    if (sessionStartDate && (moment(sessionStartDate) > this.today)) {
      this.loadMore = false;
    } else {
      this.loadMore = true;
    }
    let date = moment(this.today).format('YYYY-MM-DD');

    this.today = moment(this.today).subtract(7, 'd');

    if (!event) {
      this.wait = true;
    }

    forkJoin(
      this.pds.getDiaryDataForWeek(this.user['studentId'], date)
      // this.eventService.getExamCourseDetailsOnDayForStudent(this.user['studentId'], '2019-01-14')
    )
      .subscribe(([res1]) => {
        if (event) {
          event.complete();
          this.processedData = [];
        }
        this.dd = res1;
        if (this.dd.length > 0) {
          while (moment(this.today) >= moment(this.dd[this.dd.length - 1].date)) {
            this.today = moment(this.today).subtract(7, 'd');
          }
        } else {
          this.loadMore = false;
        }
        // this.examsData = res2;
        // for (let data of this.examsData) {
        //   this.dd.push(data);
        // }
        this.wait = false;
        let mappedData = this.getMappedData(res1);
        let valuesData = mappedData.keys();
        mappedData.forEach((value, keys) => {
          this.lastDate = this.processData(value);
          if (this.lastDate.length > 0) {
            this.processedData.push(this.lastDate[0]);
          }
        })

        // this.processedData = this.lastDate;


      }, (error) => {
        if (event) {
          event.complete();
        }
        this.wait = false;
      });
  }

  getMappedData(datas) {

    let map = new Map();
    for (let data of datas) {
      if (map.get(data.date)) {
        let someArray = map.get(data.date);
        someArray.push(data);
        map.set(data.date, someArray);
      } else {
        let array = [];
        array.push(data);
        map.set(data.date, array);

      }

    }
    return map;

  }
}
