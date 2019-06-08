import { TeacherService } from './../../srvices/teacher.service';
import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams, ViewController, ModalController, LoadingController } from 'ionic-angular';
import * as moment from 'moment';
import {DataService} from "../../srvices/data.service";
import {CalendarComponentOptions, CalendarModal, CalendarModalOptions, CalendarResult} from "ion2-calendar";

/**
 * Generated class for the TeachersAnnouncementPage page.
 *
 * See https://ionicframework.com/docs/components/#navigation for more info on
 * Ionic pages and navigation.
 */

@IonicPage()
@Component({
  selector: 'page-teachers-announcement',
  templateUrl: 'teachers-announcement.html',
})
export class TeachersAnnouncementPage {
  myParam: any;
  today: any;
  standardGrade: any;
  standardSection: any;
  announcementType = 'Test';
  announcementContent: any;
  selectedDate: any;
  announcementObject: any;
  scdId: any;
  testData: any;
  standardId: any;
  courseName: any;
  homeWorkData: any;
  noteData: any;
  standard;
  scdArray;
  scdsToShow = [];
  user;
  error;
  scdForTest;

  course;
  allCourseContent;
  courseContentsToShow = [];
  topicsVisible = false;
  courseTeacher;
  constructor(public navCtrl: NavController, public navParams: NavParams,
              private ds: DataService,
              public viewCtrl: ViewController,public modalCtrl: ModalController, public teacherService: TeacherService, public loadingCtrl: LoadingController) {
    this.user = this.ds.getUser();
    this.scdId = navParams.get('scdId');
    this.courseTeacher = this.navParams.get('courseTeacher');
    this.courseName = navParams.get('courseName');
    this.standard = this.navParams.get('standard');
    this.standardId = this.standard.id;
    this.standardGrade = this.standard.grade;
    this.standardSection = this.standard.section;
    this.course = navParams.get('course');
    this.scdArray = this.ds.getSlotCourseDetails();
    this.today =  moment().format("YYYY-MM-DD");
    console.log(`todays date is in announcement ${this.today}`);
    this.formatSCD();
  }

  formatSCD() {
    for (let scd of this.scdArray) {
      let slotEndTime  = moment(scd.gsd.start.slice(0,2) + ';' + scd.gsd.start.slice(2, 4), 'HH:mm').add(scd.gsd.duration, 'minutes').format('hh:mm');
      scd.gsd.end = slotEndTime;
    }
  }

  announce() {
    if (this.error) {
      return;
    }
    if (!this.announcementContent) {
      this.ds.presentToast('There is no content in the ' + this.announcementType);
      return;
    }
    if(this.announcementType === 'Test') {
      this.testData = {
        name: this.courseName,
        description: this.announcementContent,
        type: 'TEST',
        date: this.selectedDate,
        eventStartTime: null,
        eventEndTime: null,
        studentId: null,
        standardId: this.standardId,
        staffId: null,
        grade: null,
        academicSessionId: null,
        scd: {
          id: this.scdForTest
        }
      }
        this.announcementObject = this.testData;
    } else if (this.announcementType === 'HomeWork') {
      this.homeWorkData = {
        name: this.courseName,
        description: this.announcementContent,
        type: 'ASSIGNMENT',
        date: this.selectedDate,
        eventStartTime: null,
        eventEndTime: null,
        studentId: null,
        standardId: this.standardId,
        staffId: null,
        grade: null,
        academicSessionId: null,
        courseTeacher: {
          id: this.courseTeacher.id
        }
        }
        this.announcementObject = this.homeWorkData;
    } else if (this.announcementType === 'Note') {
      this.noteData = {
        name: this.courseName,
        description: this.announcementContent,
        type: 'DAILY_UPDATE',
        date: this.today,
        eventStartTime: null,
        eventEndTime: null,
        studentId: null,
        standardId: this.standardId,
        staffId: null,
        grade: null,
        academicSessionId: null,
        scd: {
          id: this.scdId
        }
      }
        this.announcementObject = this.noteData;
    }
    console.log(this.announcementObject);
    this.postdata();
    }

  selectAnnouncementType() {
    this.selectedDate = null;
    this.error = null;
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

  createError(errorReason) {
    this.error = 'Selected date is ' + errorReason;
  }

  dateSelected() {
    console.log(this.selectedDate);
    if (!this.selectedDate) {
      this.error = null;
      return;
    }
    let holiday = this.checkHoliday(this.selectedDate);
    if (holiday) {
      this.error = 'Selected date is a holiday';
      return;
    }
    let datesArray = this.selectedDate.split('-');
    let date = new Date(datesArray[0], parseInt(datesArray[1]) - 1, datesArray[2]);
    let day = date.getDay();
    let weekDay = this.getWeekDay(day);
    if (weekDay === 'SUNDAY') {
      this.error = 'Selected date is sunday';
      return;
    }
    if (this.announcementType === 'HomeWork') {
      this.error = null;
    }
    if (this.announcementType === 'Test') {
      this.error = null;
      let count = 0;
      this.scdsToShow = [];
      for (let scd of this.scdArray) {
        if (scd.dayOfWeek === weekDay && scd.courseTeacher.standard.id ===  this.standard.id ) {
          this.scdsToShow.push(scd);
        }
      }
      if (this.scdsToShow.length === 0) {
        this.error = 'You have no classes on ' + this.selectedDate;
      }
      if (this.scdsToShow.length === 1) {
        this.scdForTest = this.scdsToShow[0].id;
      }

    }
  }

  openCalendar() {
    const options: CalendarModalOptions = {
      title: 'select date',
      closeLabel: 'close',
      closeIcon : true,
      doneIcon: true,
      disableWeeks: [0]
    };
    let myCalendar =  this.modalCtrl.create(CalendarModal, {
      options: options
    });

    myCalendar.present();

    myCalendar.onDidDismiss((date: CalendarResult, type: string) => {
      console.log(date);
    })
  }

  getWeekDay(dayOfWeeek) {
    var weekday = new Array(7);
    weekday[0] = "SUNDAY";
    weekday[1] = "MONDAY";
    weekday[2] = "TUESDAY";
    weekday[3] = "WEDNESDAY";
    weekday[4] = "THURSDAY";
    weekday[5] = "FRIDAY";
    weekday[6] = "SATURDAY";

    return weekday[dayOfWeeek];
  }

  postdata() {
    this.teacherService.dailyUpdateService(this.announcementObject, this.user['schoolInfoId'])
    .subscribe(
      (res) => {
        // this.loadingPage();
        console.log(res);
        if(res) {
          this.loadingPage();
        } else {
          console.log('error in posting data');
        }
      }
    );
  }

  ionViewWillEnter() {
    this.getCoursesByCourseId();
  }
  getCoursesByCourseId() {
    this.teacherService.getCourseContentsByCourse(this.course.id)
      .subscribe( (data) => {
        this.allCourseContent = data;
        this.populateCourses();
      }, (error) => {

      });
  }

  populateCourses() {
    this.courseContentsToShow = [];
    for (let courseContent of this.allCourseContent) {
      if (!courseContent.parentContentId) {
        this.courseContentsToShow.push(courseContent);
      }
    }
  }

  
    ionViewDidLoad() {
    console.log('ionViewDidLoad TeachersAnnouncementPage');
  }

  loadingPage() {
    let loading = this.loadingCtrl.create({
      content: `${this.announcementType} Posted Successfully on ${this.selectedDate}, Navigating back to homepage.`
    });

    loading.present();

    setTimeout(() => {
      this.navCtrl.pop();
    }, 1000);

    setTimeout(() => {
      loading.dismiss();
    }, 4000);
  }

  close() {
    console.log('close');
    this.viewCtrl.dismiss();
  }
}
