import { Component } from '@angular/core';
import {ModalController, NavController, NavParams, Platform, ToastController} from 'ionic-angular';
import {DiscardPopupPage} from "../discard-popup/discard-popup";
import {SchoolMailService} from "../../../srvices/school-mail.service";
import {DataService} from "../../../srvices/data.service";
import {FormBuilder, Validators} from "@angular/forms";
import {TeacherService} from "../../../srvices/teacher.service";
import * as moment from 'moment';
import {MailDataPage} from "../mail-data/mail-data";


/**
 * Generated class for the NoticeBoardPage page.
 *
 * See https://ionicframework.com/docs/components/#navigation for more info on
 * Ionic pages and navigation.
 */

@Component({
  selector: 'page-meeting-request',
  templateUrl: 'meeting-request.html',
})
export class MeetingRequestPage {
  today: any;
  selectedStudent: any = null;
  mailBody: any;
  courseList: any;
  studentList: any;
  mailSubject: any;
  mailObj: any;
  meetingDate: any;
  meetingTime: any;
  mailRecipient: any;
  teacherUserId: any;
  courseDTOId: any;
  reply: any;
  isClicked = false;
  meetingRequestBody = {
    "messageType": "MEETING_REQUEST",
    "courseTeacherDTO": {"id":null},
    "fromUserId": null,
    "toUserId": null,
    "meetingDate": "YYYY-MM-DD",
    "meetingTime": "HHmm",
    "messageDTOs": [
      {
        "subject": "empty",
        "body": "empty",
        "fromUserId": null,
        "toUserId": null
      }
    ]
  };
  mailRecipients;
  teacherMap;
  teacherNameArray = [];
  user;
  courserTeacherDTOId;
  teacherMapWithId;
  disabled = false;
  teacherName;
  tabBarElement: any;

  constructor(public navCtrl: NavController, public navParams: NavParams,
              private platform: Platform,
              private schoolMailService: SchoolMailService,
              private ds: DataService,
              private toastCtrl: ToastController,
              private formBuilder: FormBuilder,
              private teacherService: TeacherService,
              private modalCtrl: ModalController) {

    if (this.navParams.get('recipient')) {
      this.mailRecipient = this.navParams.get('recipient');
      this.teacherName = this.navParams.get('teacherName');
    }
    if (this.navParams.get('teacherUserId')) {
      this.teacherUserId = this.navParams.get('teacherUserId');
      this.courserTeacherDTOId = this.navParams.get('courserTeacherDTOId');
      this.disabled = true
    }
    this.tabBarElement = document.querySelector('ion-tabs .tabbar');
    this.user = this.ds.getUser();
    this.mailRecipients = this.user.studentCourses;
    this.populateTeacher();
    this.today =  moment().format("YYYY-MM-DD");
    this.mailObj = this.formBuilder.group({
      subject: ['', Validators.required],
      teacherName: ['', Validators.required],
      meetingDate: ['', Validators.required],
      meetingTime: ['', Validators.required],
      mailSubject: ['', Validators.required],
      mailBody: ['', Validators.required]
    });

  }

  ionViewWillEnter() {
    if(this.tabBarElement) {
      this.tabBarElement.style.display = 'none';
    }
  }

  ionViewWillLeave() {
    if(this.tabBarElement) {
      this.tabBarElement.style.display = 'flex';
    }
  }

  populateTeacher() {
    let map = new Map();
    for (let teacher of this.mailRecipients) {
      if (map.has(teacher.course.masterSubject)) {
       let mapArray =  map.get(teacher.course.masterSubject);
       mapArray.push(teacher);
       map.set(teacher.course.masterSubject, mapArray)
      } else {
        let mapArray = [];
        mapArray.push(teacher);
        map.set(teacher.course.masterSubject, mapArray)
      }
    }

    this.teacherMap = map;
    this.populateTeacherMapWithId();
  }

  populateTeacherMapWithId() {
    let map = new Map();
    for (let teacher of this.mailRecipients) {
      map.set(teacher.teacher.userId, teacher);
    }
    this.teacherMapWithId = map;
  }

  getMapEnteries() {
    return Array.from(this.teacherMap.entries());
  }

  selectTeacher(teacher) {
    this.teacherNameArray = this.teacherMap.get(teacher._value);
    if (this.teacherNameArray.length === 1) {
      this.teacherUserId = this.teacherNameArray[0].teacher.userId;
      this.courserTeacherDTOId = this.teacherNameArray[0].id;
    } else {
      this.courserTeacherDTOId = null;
      this.teacherUserId = null;
    }

  }

  selectCourse(value) {
    try {
      if (value._value) {
        this.courserTeacherDTOId = this.teacherMapWithId.get(parseInt(value._value)).id;
      }
    } catch (e) {
      
    }
    console.log('selected');
  }

  getstudentList(courseDTOId) {
    let standardId = null;
    this.courseList.forEach((element) => {
      if(element.id == courseDTOId) {
        this.courseDTOId = courseDTOId;
        standardId = element.standard.id;
      }
    });
    this.studentList = null;
    console.log(`standard id selected is ${standardId}`);
    this.teacherService.getStudentsByStandardId(standardId).subscribe((res) => {
      if(res) {
        this.studentList = res;
        console.log(this.studentList);
      }
    })
  }

  studentSelected(studentUserId) {
    console.log(`student id selected is ${studentUserId}`);
    this.selectedStudent = studentUserId;
  }


    /*
      getStudentStandard() {
        this.schoolMailService.getStudentStandardByStudentId(this.user['studentId'])
          .subscribe( (data) => {
            this.getTeachersList(data['standardId']);

          }, (error) => {

          });
      }

      getTeachersList(standardId) {
        this.schoolMailService.getCourseTeacherByStandard(standardId)
          .subscribe( (data) => {
            let some = data;
            this.mailRecipients = some;
          }, (error) => {

          });
      }*/

    mailForm() {
      this.meetingRequestBody.fromUserId = this.user['userId'];
      this.meetingRequestBody.toUserId = this.teacherUserId;
      this.meetingRequestBody.meetingDate = this.mailObj.value.meetingDate;
      this.meetingRequestBody.meetingTime = this.mailObj.value.meetingTime.slice(0,2) + this.mailObj.value.meetingTime.slice(3,5);
      this.meetingRequestBody.courseTeacherDTO.id = this.courserTeacherDTOId;
      this.meetingRequestBody.messageDTOs[0].fromUserId = this.user['userId'];
      this.meetingRequestBody.messageDTOs[0].toUserId = this.teacherUserId;
      this.meetingRequestBody.messageDTOs[0].subject = this.mailObj.value.mailSubject;
      this.meetingRequestBody.messageDTOs[0].body = this.mailObj.value.mailBody;
      console.log(this.meetingRequestBody);
      if( this.meetingDate && this.meetingTime) {
        this.isClicked = true;
        this.schoolMailService.createMeetingRequest(this.meetingRequestBody).subscribe((res) => {
          this.isClicked = false;
          if(res) {
            console.log(res);
            this.presentToast();
          }
        }, (error) => {
          this.isClicked = false;
        });
      } else {
        this.presentErrorToast();
      }
    }
  presentToast() {
    let toast = this.toastCtrl.create({
      message: 'Message was sent successfully',
      duration: 1500,
      position: 'top'
    });
    toast.present();
    this.navCtrl.pop();
  }

  presentErrorToast(errorMsg?) {
      let message = 'Please fill all the fields';
    let toast = this.toastCtrl.create({
      message: errorMsg ? errorMsg : message,
      duration: 1000,
      position: 'top'
    });

    toast.onDidDismiss(() => {
      console.log('Dismissed toast');
    });

    toast.present();
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad TComposeMailPage');
  }

}
