import { TeacherService } from './../../srvices/teacher.service';
import {Component, ViewChild} from '@angular/core';
import {
  IonicPage,
  NavController,
  NavParams,
  ViewController,
  ModalController,
  LoadingController,
  Navbar, ToastController
} from 'ionic-angular';
import * as moment from 'moment';
import {DataService} from "../../srvices/data.service";
import {CalendarComponentOptions, CalendarModal, CalendarModalOptions, CalendarResult} from "ion2-calendar";
import {DashboardPage} from "../dashboard/dashboard";

/**
 * Generated class for the TeachersAnnouncementPage page.
 *
 * See https://ionicframework.com/docs/components/#navigation for more info on
 * Ionic pages and navigation.
 */

@IonicPage()
@Component({
  selector: 'page-teachers-add-event',
  templateUrl: 'teachers-add-event.html',
})
export class TeachersAddEventPage {
  @ViewChild(Navbar) navbar: Navbar;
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
  courseContentsToShow:any;
  customSyllabus;
  customSyllabusString;
  topicsVisible = false;
  courseTeacher;
  selectedIndex = 0;
  testTypes = ["Assignment", "Class Test"];
  testDetails = ["Selected Date will be submission date", "Selected date will be test date"];
  testDate;
  testDay;
  classesAssignedToTeacher;
  date;
  scd;
  isHoliday;
  isPastDay;
  timer;
  marginBottom;
  isChildCourse = false;
  isClicked = false;
  fullMarks;
  constructor(public navCtrl: NavController, public navParams: NavParams,
              private ds: DataService,
              private toastCtrl: ToastController,
              private loadingCtrl: LoadingController,
              public modalCtrl: ModalController, public teacherService: TeacherService) {
    this.user = this.ds.getUser();
    this.date = this.navParams.get('date');
    this.testDate =  moment(this.date).format('Do MMMM');
    this.testDay = moment(this.date).format('dddd');
    this.scdsToShow = [];
    this.scdArray = this.ds.getSlotCourseDetails();
    for (let scd of this.scdArray) {
      let slotEndTime  = moment(scd.gsd.start.slice(0,2) + ':' + scd.gsd.start.slice(2, 4), 'HH:mm').add(scd.gsd.duration, 'minutes').format('HH:mm');
      scd.gsd.end = slotEndTime;
      if (scd.dayOfWeek === this.testDay.toString().toUpperCase()) {
        this.scdsToShow.push(scd);
      }
    }
    this.getCourseTeacherByTeacherId();
    if (this.date.getDay() === 0 || (this.checkHoliday(moment(this.date).format('YYYY-MM-DD')))) {
      this.isHoliday = true
    }

    if (moment(this.date).format('YYYY-MM-DD') < moment().format('YYYY-MM-DD')) {
      this.isPastDay = true;
    }

    this.startTimer()
  }

  startTimer() {
    let i = 0;
    this.timer = setInterval( () => {
      i++;
      if (this.selectedIndex === 3 || this.selectedIndex === 2) {
        if (i %2 == 0) {
          let element = document.getElementsByClassName('mat-content-wrapper-checkbox')[0] as HTMLElement;
          element.style.height = '100vh';
        }
        else if (i %2 == 1) {
          let element = document.getElementsByClassName('mat-content-wrapper-checkbox')[0] as HTMLElement;
          element.style.height = '95vh';
        }
        let scrollContent = document.getElementsByClassName('scroll-content');
        let footer = scrollContent[scrollContent.length - 1] as HTMLElement;
        this.marginBottom = footer.style.marginBottom;
      }
      if ((this.selectedIndex === 0 || this.selectedIndex === 1) && this.marginBottom) {
          let footerElement = document.getElementsByClassName('no-background')[0] as HTMLElement;
          footerElement.style.height = this.marginBottom;
      }
    }, 100);

  }

  ionViewWillLeave() {
    console.log(5);
    clearInterval(this.timer);
  }

  ionViewDidEnter() {
    this.navbar.backButtonClick = (e: UIEvent) => {
      // Print this event to the console
      if (this.selectedIndex > 0) {
        this.selectedIndex--;
      } else  {
        clearInterval(this.timer);
        this.navCtrl.pop();
      }

      // Navigate to another page
    }  }
  getCourseTeacherByTeacherId() {
    this.teacherService.getCourseTeacherByTeacherId(this.user['staffId'], this.user['termId']).subscribe(
      (data) => {
        this.classesAssignedToTeacher = data;
      });
  }

  getSlotCourseDetails() {
    this.teacherService.getScdByTeacherAndTermId(this.user['termId'])
      .subscribe(
        (res) => {
          this.scdArray = res;
          this.scdsToShow = [];
          this.scdArray = this.ds.getSlotCourseDetails();
          for (let scd of this.scdArray) {
            if (scd.dayOfWeek === this.testDay.toString().toUpperCase()) {
              this.scdsToShow.push(scd);
            }
          }

          console.log(this.scdsToShow);
        }, (error) => {

        });

  }

  getStartTime(time) {
    return moment(time.slice(0,2) + ';' + time.slice(2, 4), 'HH:mm').format('hh:mm A');
  }

  getEndTime(gsd) {
   return moment(gsd.start.slice(0,2) + ';' + gsd.start.slice(2, 4), 'HH:mm').add(gsd.duration, 'minutes').format('hh:mm A');
  }




  formatSCD() {
    for (let scd of this.scdArray) {
      let slotEndTime  = moment(scd.gsd.start.slice(0,2) + ';' + scd.gsd.start.slice(2, 4), 'HH:mm').add(scd.gsd.duration, 'minutes').format('hh:mm');
      scd.gsd.end = slotEndTime;
    }

    // this.formatSCDForTest();
  }

  formatSCDForTest() {

  }

  getClass(data) {

    if (this.isHoliday || this.isPastDay) {
      return 'disable';
    }
    if (data === this.testTypes[1]) {
      if (this.scdsToShow.length === 0) {
        return 'disable';
      }
    }
  }

  getTestDetails(i) {
    if ((this.scdsToShow.length == 0) && (i == 1)) {
      return 'You have no classes on the selected date';
    }
    return this.testDetails[i];
  }

  getHeaderForTestSelection() {
    if (this.isHoliday) {
      return 'Selected date is holiday.'
    }
    if (this.isPastDay) {
      return 'Events cannot be posted on past dates';
    }
    return 'Please select an event type to add on ' +  this.testDate;
  }

  selectClass(data) {
    if (this.isHoliday || this.isPastDay) {
      return;
    }
    if (this.scdsToShow.length === 0 && data === this.testTypes[1]) {
      return;
    }
    this.announcementType = data;
    this.selectedIndex++;
  }

  selectContents(data) {
    if (data.courseTeacher) {
      this.scd = data;
      this.courseTeacher = data.courseTeacher;
      this.course = data.courseTeacher.course;
    } else {
      this.courseTeacher = data;
      this.course = data.course;
    }
    this.getCoursesByCourseId();
    this.selectedIndex++;
  }

  getHeader() {
    let header = 'Add Event';
    return header;
  }

  addDescription() {
    let count = 0;
    for (let data of this.courseContentsToShow) {
      if (data.selected) {
        count++;
        break;
      }
    }
    if (!this.customSyllabus && !count) {
      this.ds.presentToast('Please select atleast one course to continue.');
    } else if (this.customSyllabus && !this.customSyllabusString) {
      this.ds.presentToast('Please write description of custom syllabus.');
    // }
    // if (!count) {
    //   this.ds.presentToast('Please select atleast one course to continue.');
    } else {
      this.selectedIndex++;
    }
  }

  removeContent(i) {
    this.courseContentsToShow[i].selected = !this.courseContentsToShow[i].selected;
  }

  getErrorForNoContent() {
    let i = 0;
    for (let data of this.courseContentsToShow) {
      if (data.selected) {
        i++;
        return false;
      }
    }
    if (i=== 0) {
      return true;
    }
  }

  announce() {
    if (this.isClicked) {
      return;
    }
    if (!this.announcementContent) {
      this.ds.presentToast('There is no content in the ' + this.announcementType);
      return;
    }
    let keyword = null;
    if (this.customSyllabus && this.customSyllabusString) {
      keyword = [this.customSyllabusString];
    }
    if(this.announcementType === this.testTypes[1]) {
      this.testData = {
        name: this.course.masterSubject,
        description: this.announcementContent,
        type: 'TEST',
        date: moment(this.date).format('YYYY-MM-DD'),
        standardId: this.courseTeacher.standard.id,
        fullMarks: this.fullMarks ? this.fullMarks : null,
         scd: {
          id: this.scd.id
        },
        keywords: keyword
      };
        this.announcementObject = this.testData;
    } else if (this.announcementType === this.testTypes[0]) {
      this.homeWorkData = {
        name: this.course.masterSubject,
        description: this.announcementContent,
        type: 'ASSIGNMENT',
        date: moment(this.date).format('YYYY-MM-DD'),
        standardId: this.courseTeacher.standard.id,
        fullMarks: this.fullMarks ? this.fullMarks : null,
        courseTeacher: {
          id: this.courseTeacher.id
        },
        keywords: keyword
        };
        this.announcementObject = this.homeWorkData;
    }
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
    this.isClicked = true;
    this.teacherService.dailyUpdateService(this.announcementObject, this.user['schoolInfoId'])
    .subscribe(
      (res) => {
        this.isClicked = false;
        // this.loadingPage();
        console.log(res);
        if(res) {
          let eventId = res[0].id;
          let body = [];
          if (!this.customSyllabus) {
            for (let data of this.courseContentsToShow) {
              if (data.selected) {
                let course = {
                  eventId: eventId,
                  courseContent: {
                    id: data.id
                  }
                };
                body.push(course);
              }
            }
            if (body.length > 0) {
              this.linkEventToCourses(eventId, body);
            }
          }
          this.loadingPage();
        } else {
          console.log('error in posting data');
        }
      }, (error) => {
        this.isClicked = false;
      }
    );
  }

  linkEventToCourses(eventId, body) {
    this.teacherService.linkCourseContentsToEvent(eventId, body)
      .subscribe( (success) => {

      }, (error) => {

      } );
  }

  getCoursesByCourseId() {
    this.teacherService.getCourseContentsByCourse(this.course.id)
      .subscribe( (data) => {
        this.allCourseContent = data;
        this.courseContentsToShow = data;
        this.populateCourses();
      }, (error) => {

      });
  }

  populateCourses() {
    this.isChildCourse = false;
    // this.courseContentsToShow = [];
    for (let courseContent of this.courseContentsToShow) {
      if (courseContent.parentContentId) {
        this.isChildCourse = true;
        break;
      }
    }
  }

  
    ionViewDidLoad() {
    console.log('ionViewDidLoad TeachersAnnouncementPage');
  }

  loadingPage() {
    let toaster = this.toastCtrl.create( {
      message: `${this.announcementType} Posted Successfully on ${this.testDate}`,
      position: 'top',
      duration: 1500
    });
    toaster.present();
    clearInterval(this.timer);
    this.navCtrl.pop().then(
      () => {
        this.navParams.get('resolve')(true);
      }
    );

  }


}
