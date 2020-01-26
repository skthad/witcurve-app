import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams, ModalController, MenuController } from 'ionic-angular';
import { TeachersNoteModalPage } from '../teachers-note-modal/teachers-note-modal';
import { TeachersAnnouncementPage } from '../teachers-announcement/teachers-announcement';
import { TeacherService } from '../../srvices/teacher.service';
import { filter } from 'rxjs/operators';
import { AttendanceListPage } from '../attendance-list/attendance-list';
import {DataService} from "../../srvices/data.service";
import * as moment from "moment";
import {SchoolMailService} from "../../srvices/school-mail.service";
import {forkJoin} from "rxjs/observable/forkJoin";
import {CustomAnalyticsService} from "../../srvices/custom-analytics.service";
/**
 * Generated class for the TeachersHomepagePage page.
 *
 * See https://ionicframework.com/docs/components/#navigation for more info on
 * Ionic pages and navigation.
 */

@IonicPage()
@Component({
  selector: 'page-teachers-homepage',
  templateUrl: 'teachers-homepage.html',
})
export class TeachersHomepagePage {
  today: number;
  myDate: any;
  classesToday: any = [];
  allClassesByTeacher: any = [];
  dayOfTheWeek: string;
  dairyDataToday: any = [];
  mapped: any;
  noClassesMessage: boolean;
  testRes: any[];
  announcementsRes: any[];
  user;
  scdArray;
  isTermId : boolean = false;
  isHolidayToday;
  constructor(
    public navCtrl: NavController, 
    public navParams: NavParams, 
    public modalCtrl: ModalController,
    public teacherService: TeacherService,
    private ds: DataService,
    private caService: CustomAnalyticsService,
    private schoolMailService: SchoolMailService,
    public menuCtrl: MenuController
    ) {
      this.menuCtrl.enable(true, 'teacherMenu');
      this.menuCtrl.enable(false, 'parentMenu');
      this.ds.getUserObject().subscribe((data) => {
        this.user = data;
        if (!this.isTermId) {
          if (this.user && this.user['termId']) {
            this.isTermId = true;
            this.getData();
          }
        }
      })
    }

  ionViewDidEnter() {
    this.caService.trackView('Staff Diary');
  }
  ionViewWillEnter() {
    this.user = this.ds.getUser();
    this.today = Date.now();
    console.log('view will enter - TeachersHomepagePage');
    this.dayOfTheWeek = this.dayOfWeek().toUpperCase();
    console.log('day od the week from function is -', this.dayOfTheWeek);
    this.classesToday = [];
    if (this.user && this.user['termId']) {
      this.isTermId = true;
      this.getData();
    }
  }

  doRefresh(event) {
    forkJoin(
      this.schoolMailService.getUserContext(),
      this.teacherService.getAllEventsOnGivenDateForStaff(this.user['termId']),
      this.teacherService.getScdByTeacherAndTermId(this.user['termId'])
    )
      .subscribe(([res1, res2, res3]) => {
        event.complete();
        this.allClassesByTeacher = res3;
        this.ds.setSlotCourseDetails(this.allClassesByTeacher);
        this.populateTodaysSlots();
        this.ds.setUserDetailsForTeacher(res1);
        this.user = this.ds.getUser();
        this.isHolidayToday = false;
        let holidayList = this.user['holidayList'];
        let today = new Date().toLocaleDateString('sv-SE');
        for (let holiday of holidayList) {
          if (holiday.date == today) {
            this.isHolidayToday = true;
          }
        }
        if (!this.isHolidayToday) {
          let datas = res2;
          this.dairyDataToday = [];
          for (let data of datas ) {
            if (data.type === 'DAILY_UPDATE') {
              this.dairyDataToday.push(data);
            }
          }
          if(this.classesToday.length === 0) {
            this.noClassesMessage = true;
          } else {
            this.noClassesMessage = false;
          }

          this.populateDailyUpdateData();
        }
      }, (error) => {
        event.complete();

      } );
  }



  getData() {
    let holidayList = this.user['holidayList'];
    let today = new Date().toLocaleDateString('sv-SE');
    for (let holiday of holidayList) {
      if (holiday.date == today) {
        this.isHolidayToday = true;
      }
    }
    if (!this.isHolidayToday) {
      if (this.ds.getSlotCourseDetails()) {
        this.allClassesByTeacher = this.ds.getSlotCourseDetails();
        this.populateTodaysSlots();
        this.diaryUpdatefunction();
      } else {
        this.getSlotCourseDetails();
      }
    } else {
      this.getSlotCourseDetails();
    }
    // this.testUpdateFunction();
    // this.assignmentUpdateFunction();
  }

  populateDailyUpdateData() {
    for (let data of this.classesToday) {
      for (let dailyUpdate  of this.dairyDataToday) {
        if (dailyUpdate.standardId === data.standard.id && data.scdId== dailyUpdate.scd.id) {
          data.description = dailyUpdate.description;
          data.dailyUpdate = dailyUpdate;
        }
      }
      data.loader = false;
    }
  }

  populateTodaysSlots() {
    // this.dayOfTheWeek = 'WEDNESDAY';
    this.classesToday = [];
    this.allClassesByTeacher.forEach(element => {
      if (element.dayOfWeek == this.dayOfTheWeek) {
        this.classesToday.push(
          {
            courseTeacher: element.courseTeacher,
            scdId: element.id,
            standard: element.courseTeacher.standard,
            course: element.courseTeacher.course,
            courseName: element.courseTeacher.course.displayName,
            timeSlot: moment(element.gsd.start, 'HHmm').format('hh:mm A') + ' - '+ moment(element.gsd.start, 'HHmm').add(element.gsd.duration, 'minutes').format('hh:mm A'),
            description: null,
            loader: true
          }
        );
      }
    });


  }

  getSlotCourseDetails() {
    this.teacherService.getScdByTeacherAndTermId(this.user['termId'])
      .subscribe(
      (res) => {
        console.log(res);
        this.classesToday = [];
        this.allClassesByTeacher = res;
        this.ds.setSlotCourseDetails(this.allClassesByTeacher);
        this.scdArray = res;
        this.populateTodaysSlots();
        this.diaryUpdatefunction();
      }, (error) => {

    });

  }

  diaryUpdatefunction() {
        this.teacherService.getAllEventsOnGivenDateForStaff(this.user['termId']).subscribe(
          (res) => {
            console.log('diary data today', res);
            let datas = res;
            this.dairyDataToday = [];
            for (let data of datas ) {
              if (data.type === 'DAILY_UPDATE') {
                this.dairyDataToday.push(data);
              }
            }
            if(this.classesToday.length === 0) {
              this.noClassesMessage = true;
            } else {
              this.noClassesMessage = false;
            }

            this.populateDailyUpdateData();
            console.log('%c classesToday updated is - ', 'color:red', this.classesToday);
          }
        );
  }

  testUpdateFunction() {
    this.teacherService.getTestByStaffToday(this.user['termId']).subscribe((data) => {
      if(data) {
        this.testRes = data;
      }
    });
  }

  assignmentUpdateFunction() {
    this.teacherService.getAssignmentByStaffToday(this.user['termId']).subscribe((data) => {
      if(data) {
        this.announcementsRes = data;
      }
    });
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad TeachersHomepagePage');
    console.log(this.myDate);
  }

  openDiaryModal(standard, sectionTime, scdId, course) {
    let myModal = this.modalCtrl.create(TeachersNoteModalPage, { 'standard': standard,
      'sectionTime': sectionTime,
      'scdId': scdId,
      course: course
    });
    myModal.present();
    myModal.onDidDismiss( (data) => {
      console.log('diary modal closed -', data);
      this.diaryUpdatefunction();
    });
  }

  editDailyUpdate(data, standard, sectionTime, scdId, course) {
    let myModal = this.modalCtrl.create(TeachersNoteModalPage, {data: data,
      'standard': standard,
      'sectionTime': sectionTime,
      'scdId': scdId,
      course: course
    });
    myModal.present();
    myModal.onDidDismiss( (data) => {
      console.log('diary modal closed -', data);
      this.diaryUpdatefunction();
    });
  }

  dayOfWeek() {
    var d = new Date();
    var weekday = new Array(7);
    weekday[0] = "Sunday";
    weekday[1] = "Monday";
    weekday[2] = "Tuesday";
    weekday[3] = "Wednesday";
    weekday[4] = "Thursday";
    weekday[5] = "Friday";
    weekday[6] = "Saturday";

    return weekday[d.getDay()];
  }

  openAnnouncementModal(standard, course, scdId, courseName, scd) {
    let announcementModal = this.modalCtrl.create(TeachersAnnouncementPage, { standard: standard,
      courseTeacher: scd.courseTeacher,
      course: course,
      courseName: courseName,
      scdId: scdId });
    announcementModal.present();
    announcementModal.onDidDismiss( (data) => {
    });
  }


  openAttendancePage(standard) {
    let attendancePageModal = this.modalCtrl.create(AttendanceListPage, {'standard': standard});
    attendancePageModal.present();
  }

}
