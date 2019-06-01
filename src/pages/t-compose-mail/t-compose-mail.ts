import { TeacherService } from './../../srvices/teacher.service';
import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams, ToastController } from 'ionic-angular';
import {Validators, FormBuilder, FormGroup } from '@angular/forms';
import { TGlobalProvider } from '../../providers/t-global/t-global';
import * as moment from 'moment';
import {DataService} from "../../srvices/data.service";

/**
 * Generated class for the TComposeMailPage page.
 *
 * See https://ionicframework.com/docs/components/#navigation for more info on
 * Ionic pages and navigation.
 */

@IonicPage()
@Component({
  selector: 'page-t-compose-mail',
  templateUrl: 't-compose-mail.html',
})
export class TComposeMailPage {
  today: any;
  mailType: any;
  classAndSection: any;
  selectedStudent: any = null;
  mailBody: any;
  courseList: any;
  studentList: any;
  mailSubject: any;
  mailObj:any;
  meetingDate:any;
  meetingTime:any;
  personalMessageBody = {
    "messageType": "PERSONAL",
    "fromUserId": null,
    "toUserId": null,
    "messageDTOs": [
      {
        "subject": "empty",
        "body": "empty",
        "fromUserId": null,
        "toUserId": null
      }
    ]
  };
  subjectNoteBody = {
    "messageType": "SUBJECT_NOTE",
    "courseTeacherDTO": {"id":null},
    "fromUserId": null,
    "messageDTOs": [
      {
        "subject": "empty",
        "body": "empty",
        "fromUserId": null
      }
    ]
  };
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
  courseToShow;
  teacherId: number;
  teacherUserId: any;
  courseDTOId: any;
  reply: any;
  replyThreadId: any;
  replyToUserId: any;
  user;
  course;
  studentObject;
  isClicked = false;
  isAdminMsg;
  constructor(private toastCtrl: ToastController, public tGlobal: TGlobalProvider,
              private ds: DataService, private formBuilder: FormBuilder, public navCtrl: NavController, public navParams: NavParams, public teacherService: TeacherService) {
    // this.reply = this.navParams.get('reply');
    // this.replyThreadId = this.navParams.get('threadId');
    // this.replyToUserId = this.navParams.get('replyToUserId');
    if (navParams.get('isAdminMsg')) {
      this.isAdminMsg = this.navParams.get('isAdminMsg');
    }
    this.teacherId = this.tGlobal.teacherId;
    this.teacherUserId = this.tGlobal.teacherUserId;
    if (this.navParams.get('course')) {
      this.course = this.navParams.get('course');
      this.classAndSection = this.course.id;
      this.studentObject = this.navParams.get('studentObject');
      this.selectedStudent = this.studentObject.student.userId;
      this.mailType = 'PERSONAL';
    }
    // this.teacherId =2;
    // this.teacherUserId = 6;
    console.log(`teacher id is set to ${this.teacherId}`);
    this.today =  moment().format("YYYY-MM-DD");
    this.user = this.ds.getUser();
    this.teacherService.getCourseTeacherByTeacherId(this.user['staffId'], this.user['termId']).subscribe((res) => {
      if(res) {
        this.courseList = res;
        console.log(this.courseList);
      }
    });
    if (!this.isAdminMsg) {
      this.mailObj = this.formBuilder.group({
        mailType: ['', Validators.required],
        classAndSection: ['', Validators.required],
        selectedStudent: [''],
        meetingDate: [''],
        meetingTime: [''],
        mailSubject: ['', Validators.required],
        mailBody: ['', Validators.required]
      });
    } else {
      this.mailObj = this.formBuilder.group({
        mailType: [''],
        classAndSection: [''],
        selectedStudent: [''],
        meetingDate: [''],
        meetingTime: [''],
        mailSubject: ['', Validators.required],
        mailBody: ['', Validators.required]
      });
    }
  }

  getCoursePlaceholder() {
    if (this.course) {
      return this.course.grade + '-' + this.course.section + ' (' + this.course.masterSubject + ')';
    }
  }

  getStudentPlaceHolder() {
    if (this.course) {
      return this.studentObject.student.firstName + ' ' + this.studentObject.student.lastName;
    }
  }

  getstudentList(courseDTOId) {
    let standardId = null;
    this.courseList.forEach((element) => {
      if(element.id == courseDTOId) {
        this.courseDTOId = courseDTOId;
        standardId = element.standard.id;
        this.courseToShow = element;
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

  mailForm() {
    console.log(this.mailObj.value.mailBody);
    if(this.mailType == 'PERSONAL' || this.isAdminMsg) {
      if (this.mailType == 'PERSONAL') {
        this.personalMessageBody.toUserId = this.mailObj.value.selectedStudent;
        this.personalMessageBody.messageDTOs[0].toUserId = this.mailObj.value.selectedStudent;
      } else {
        this.personalMessageBody.toUserId = this.user['mainSchoolInfoUserId'];
        this.personalMessageBody['schoolBoardAdminMessage'] = true;
        this.personalMessageBody.messageDTOs[0].toUserId = this.user['mainSchoolInfoUserId'];
      }
      this.personalMessageBody.fromUserId = this.teacherUserId;
      this.personalMessageBody.messageDTOs[0].subject = this.mailObj.value.mailSubject;
      this.personalMessageBody.messageDTOs[0].body = this.mailObj.value.mailBody;
      this.personalMessageBody.messageDTOs[0].fromUserId = this.teacherUserId;
      console.log(this.personalMessageBody);
      if(this.selectedStudent || this.isAdminMsg) {
        this.isClicked = true;
        this.teacherService.createPersonalMessageThread(this.personalMessageBody).subscribe((res) => {
          this.isClicked = false;
          if(res) {
            console.log(res);
            this.presentToast();
          }
        }, (error) => {
          this.isClicked = false;
        });
      }else {
        this.presentErrorToast();
      }
    } else if (this.mailType === 'SUBJECT_NOTE') {
      this.subjectNoteBody.fromUserId = this.teacherUserId;
      this.subjectNoteBody.courseTeacherDTO.id = this.courseDTOId;
      this.subjectNoteBody.messageDTOs[0].fromUserId = this.teacherUserId;
      this.subjectNoteBody.messageDTOs[0].subject = this.mailObj.value.mailSubject;
      this.subjectNoteBody.messageDTOs[0].body = this.mailObj.value.mailBody;
      console.log(this.subjectNoteBody);
      this.isClicked = true;
      this.teacherService.createSubjectNoteMessageThread(this.subjectNoteBody).subscribe((res) => {
        this.isClicked = false;
        if(res) {
          console.log(res);
          this.presentToast();
        }
      }, (error) => {
        this.isClicked = false;
      });
    } else if (this.mailType === 'MEETING_REQUEST') {
      this.meetingRequestBody.fromUserId = this.teacherUserId;
      this.meetingRequestBody.toUserId = this.mailObj.value.selectedStudent;
      this.meetingRequestBody.meetingDate = this.mailObj.value.meetingDate;
      this.meetingRequestBody.meetingTime = this.mailObj.value.meetingTime.slice(0,2) + this.mailObj.value.meetingTime.slice(3,5);
      this.meetingRequestBody.courseTeacherDTO.id = this.courseDTOId;
      this.meetingRequestBody.messageDTOs[0].fromUserId = this.teacherUserId;
      this.meetingRequestBody.messageDTOs[0].toUserId = this.mailObj.value.selectedStudent;
      this.meetingRequestBody.messageDTOs[0].subject = this.mailObj.value.mailSubject;
      this.meetingRequestBody.messageDTOs[0].body = this.mailObj.value.mailBody;
      console.log(this.meetingRequestBody);
      if(this.selectedStudent && this.meetingDate && this.meetingTime) {
        this.isClicked = true;
        this.teacherService.createMeetingRequestMessageThread(this.meetingRequestBody).subscribe((res) => {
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

  presentErrorToast() {
    let toast = this.toastCtrl.create({
      message: 'Please fill all the fields',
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
