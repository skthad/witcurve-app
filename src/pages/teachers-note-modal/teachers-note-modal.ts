import { TeacherService } from './../../srvices/teacher.service';
import { Component } from '@angular/core';
import {IonicPage, NavController, NavParams, ViewController, LoadingController, ToastController} from 'ionic-angular';
import * as moment from 'moment';
import {DataService} from "../../srvices/data.service";
import {forkJoin} from "rxjs/observable/forkJoin";
import {NoticeService} from "../../srvices/notice.service";

/**
 * Generated class for the TeachersNoteModalPage page.
 *
 * See https://ionicframework.com/docs/components/#navigation for more info on
 * Ionic pages and navigation.
 */

@IonicPage()
@Component({
  selector: 'page-teachers-note-modal',
  templateUrl: 'teachers-note-modal.html',
})
export class TeachersNoteModalPage {
  today: any;
  standardGrade: any;
  standardSection: any;
  sectionTime: any;
  diaryContent: "";
  date: any;
  dairyNote = 
    {
    name: "Daily Update",
    description: null,
    type: "DAILY_UPDATE",
    date: null,
    eventStartTime: null,
    eventEndTime: null,
    studentId: null,
    standardId: 1,
    staffId: null,
    grade: null,
    academicSessionId: null,
      keywords: [],
    scd: {
      id: null
    }
  };
  standard;
  scdId: number;
  data;
  isEditing;
  isClicked = false;
  course;
  courseContent;
  activeCourseContent;
  isChildCourse = false;
  nearestTargetContent;
  nearestTargetDate;
  differenceDate;
  user;
  constructor(public navCtrl: NavController, public navParams: NavParams,
              private ds: DataService,
              private toastCtrl: ToastController,
              public viewCtrl: ViewController,
              public teacherService: TeacherService,
    private noticeService: NoticeService,
    public loadingCtrl: LoadingController ) {
    this.today = Date.now();
    this.user = this.ds.getUser();
    this.date =  moment().format("YYYY-MM-DD");
    this.standard = this.navParams.get('standard');
    this.standardGrade = this.standard.grade;
    this.standardSection = this.standard.section;

    this.sectionTime = navParams.get('sectionTime');
    if (this.navParams.get('data')) {
      this.data = this.navParams.get('data');
      this.isEditing = true;
      this.diaryContent = this.data.description;
    }
    this.scdId = navParams.get('scdId');
    this.course = this.navParams.get('course');
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad TeachersNoteModalPage');
    console.log('today is ', moment().format("DD-MM-YYYY"));
  }

  ionViewDidEnter() {
    this.getCourseContent()
  }

  getCourseContent() {
    if (this.data) {
        forkJoin(
          this.teacherService.getCourseContentsByCourse(this.course.id),
          this.noticeService.getCourseContentByEvent(this.data.id)
        )
          .subscribe( ([res1, res2]) => {
            this.courseContent = res1;
            this.activeCourseContent = res2;
            this.populateCourses();
          }, (error) => {

          });
    } else {
      this.teacherService.getCourseContentsByCourse(this.course.id)
        .subscribe((data) => {
          this.courseContent = data;
          this.populateCourses();

        }, (error) => {

        });
    }
  }

  populateCourses() {
    this.isChildCourse = false;
    // this.courseContentsToShow = [];
    let i = -1;
    let targetI = -1;
    var someTarget = -1;
    for (let courseContent of this.courseContent) {
      if (courseContent.parentContentId) {
        i++;
        if (this.activeCourseContent) {
          this.activeCourseContent.filter((activeCourse) => {
            if (courseContent.id == activeCourse.id) {
              courseContent.selected = true;
              someTarget = i ;
            }
          });
        }
        if (courseContent.targetDate) {
          if (!this.nearestTargetContent) {

            this.nearestTargetContent = Object.assign({}, courseContent);
            this.nearestTargetDate = moment(courseContent.targetDate);
            this.differenceDate = Math.abs(moment(courseContent.targetDate).diff(moment(), 'days'));
            targetI = i;

          } else {
            if (this.differenceDate > (Math.abs(moment(courseContent.targetDate).diff(moment(), 'days')))) {
              this.differenceDate = Math.abs(moment(courseContent.targetDate).diff(moment(), 'days'));
              this.nearestTargetContent = Object.assign({}, courseContent);
              this.nearestTargetDate = moment(courseContent.targetDate);
              targetI = i;
            }
          }
        }
        this.isChildCourse = true;
      }
    }

    if (!this.isChildCourse) {
      for (let courseContent of this.courseContent) {
        i++;
        if (this.activeCourseContent) {
          this.activeCourseContent.filter((activeCourse) => {
            if (courseContent.id == activeCourse.id) {
              courseContent.selected = true;
              someTarget = i ;
            }
          });
        }
        if (courseContent.targetDate) {
          if (!this.nearestTargetContent) {
            targetI = i;
            this.nearestTargetContent = Object.assign({}, courseContent);
            this.nearestTargetDate = moment(courseContent.targetDate);
            this.differenceDate = Math.abs(moment(courseContent.targetDate).diff(moment(), 'days'));

          } else {
            if (this.differenceDate > (Math.abs(moment(courseContent.targetDate).diff(moment(), 'days')))) {
              this.differenceDate = Math.abs(moment(courseContent.targetDate).diff(moment(), 'days'));
              this.nearestTargetContent = Object.assign({}, courseContent);
              this.nearestTargetDate = moment(courseContent.targetDate);
              targetI = i;

            }
          }
        }
      }
    }



    setTimeout( () => {
      if ((targetI > -1) && !this.data ) {
        document.getElementsByClassName('subject')[0].parentElement.parentElement.parentElement.scrollLeft = document.getElementsByClassName('subject')[targetI].parentElement.offsetLeft + (document.getElementsByClassName('subject')[targetI].clientWidth/2) - window.innerWidth/2;
      }
      if ( (someTarget > -1) && this.data) {
        document.getElementsByClassName('subject')[0].parentElement.parentElement.parentElement.scrollLeft = document.getElementsByClassName('subject')[someTarget].parentElement.offsetLeft + (document.getElementsByClassName('subject')[someTarget].clientWidth/2) - window.innerWidth/2;
      }
      }, 0);

  }
  updateDiaryData()  {
    this.isClicked = true;
    this.data.description = this.diaryContent;
    this.teacherService.updateDailyEvent(this.data, this.user['schoolInfoId'])
      .subscribe( (data) => {
        this.isClicked = false;
        this.unlinkCourseContent(data);
        this.loadingPage();
      }, (error) => {
        this.isClicked = false;
      });
  }

  unlinkCourseContent(data) {
    this.teacherService.unlinkCourseContentsToEvent(data[0].id)
      .subscribe((res) => {
        this.addCourseContentToEvent(data);
      }, (error) => {

      });
  }

  addCourseContentToEvent(res) {
    let eventId = res[0].id;
    let body = [];
    for (let data of this.courseContent) {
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

  linkEventToCourses(eventId, body) {
    this.teacherService.linkCourseContentsToEvent(eventId, body)
      .subscribe( (success) => {

      }, (error) => {

      } );
  }

  postDiaryData() {
    if (this.isClicked) {
      return;
    }
    if (!this.diaryContent ) {
      this.ds.presentToast('The diary update cannot be empty');
      return
    }
    /*let keywords = [];
    for (let course of this.courseContent) {
      if (course.selected) {
        keywords.push(course.contentName);
      }
    }
    if (keywords.length ==  0) {
      this.ds.presentToast('Please select atleast one course');
      return;
    }*/
    if (this.data) {
      // this.data.keywords = keywords;
      this.updateDiaryData();
      return;
    }
    // this.dairyNote.keywords = keywords;
    this.dairyNote.name = 'Daily Update test';
    this.dairyNote.description = this.diaryContent;
    this.dairyNote.date = this.date;
    this.dairyNote.scd.id = this.scdId;
    this.dairyNote.standardId = this.standard.id;
    // console.log()
    this.isClicked = true;
    this.teacherService.dailyUpdateService(this.dairyNote, this.user['schoolInfoId'])
    .subscribe(
      (res) => {
        this.isClicked = false;
        this.addCourseContentToEvent(res);
        this.loadingPage();
        console.log(res);
      }, (error) => {
        this.isClicked = false;
      }
    );
  }

  loadingPage() {
    let message = '';
    if (this.data) {
      message = 'Note Updated Successfully'
    } else {
      message = 'Note Posted Successfully'
    }
    let toaster = this.toastCtrl.create({
      message: message,
      duration: 1500,
      position: 'top'
    });
    toaster.present();
    this.navCtrl.pop();
  }


  selectContent(i) {
    if (!this.courseContent[i].selected) {
      var selectedCount=  0;
      for (let course of this.courseContent) {
        if (course.selected) {
          selectedCount++;
        }
      }
      if (selectedCount >=3) {
        this.ds.presentToast('Maximum 3 topics can be selected!');
        return
      }
    }
    this.courseContent[i].selected = !this.courseContent[i].selected;
  }

  close() {
    let dataChanged = [{dataUpdated: true}];
    console.log('close');
    this.viewCtrl.dismiss(dataChanged);
  }
}
