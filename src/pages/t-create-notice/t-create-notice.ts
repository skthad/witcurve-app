import { TeacherService } from './../../srvices/teacher.service';
import { Component } from '@angular/core';
import {IonicPage, LoadingController, NavController, NavParams, ToastController} from 'ionic-angular';
import {Validators, FormBuilder, FormGroup } from '@angular/forms';
import { TGlobalProvider } from '../../providers/t-global/t-global';
import * as moment from 'moment';
import {DataService} from "../../srvices/data.service";
import {NoticeService} from "../../srvices/notice.service";

/**
 * Generated class for the TComposeMailPage page.
 *
 * See https://ionicframework.com/docs/components/#navigation for more info on
 * Ionic pages and navigation.
 */

@IonicPage()
@Component({
  selector: 'page-t-create-notice',
  templateUrl: 't-create-notice.html',
})
export class TCreateNoticePage {
  today: any;

  mailBody: any;
  courseList: any;
  studentList: any;
  mailSubject: any;
  mailObj:any;
  meetingDate:any;
  meetingTime:any;


  courseToShow;
  teacherId: number;
  teacherUserId: any;
  courseDTOId: any;
  reply: any;
  name;
  description;
  user;
  standardForClassTeacher = [];
  standardId;
  standardObject;
  isClicked = false;
  constructor(private toastCtrl: ToastController,
              private ds: DataService,
              private loadingCtrl: LoadingController,
              private formBuilder: FormBuilder, public navCtrl: NavController, public navParams: NavParams, public noticeService: NoticeService) {
    // this.reply = this.navParams.get('reply');
    // this.replyThreadId = this.navParams.get('threadId');
    // this.replyToUserId = this.navParams.get('replyToUserId');
    // this.teacherId =2;
    // this.teacherUserId = 6;
    this.today =  moment().format("YYYY-MM-DD");
    this.user = this.ds.getUser();
    this.getStandardForClassTeacher();

    this.mailObj = this.formBuilder.group({
      standard: ['', Validators.required],
      noticeName: ['', Validators.required],
      noticeDescription: ['', Validators.required],
    });
  }

  getStandardForClassTeacher() {
    let teacherForClasses  = this.user['teacherForClasses'];
    for(let i= 0 ; i< teacherForClasses.length; i++) {
      if (teacherForClasses[i].classTeacherId === this.user['staffId']) {
        this.standardForClassTeacher.push(teacherForClasses[i]);
      }
    }

    if (this.standardForClassTeacher.length === 1) {
      this.standardId = this.standardForClassTeacher[0].id;
      this.standardObject = this.standardForClassTeacher[0];
    }
  }

  getstudentList(standardDetails) {

    this.standardForClassTeacher.forEach((element) => {
      if (element.id == standardDetails) {
        this.standardObject = element;
      }

    });
  }


  mailForm() {
    let signature = this.user['firstName'];
    if (this.user['middleName']) {
      signature += ' ' + this.user['middleName'];
    }
    if (this.user['lastName']) {
      signature += ' ' + this.user['lastName'];
    }
    signature = 'Class Teacher';
    this.isClicked = true;
   this.noticeService.createNoticeByStaff(this.name, this.description, signature, 'NOTICE', new Date().toLocaleDateString('sv-SE'), null, null, null, this.standardId, null, this.user['schoolInfoId'])
     .subscribe( (data) => {
       this.isClicked = false;
      this.presentLoader();
     }, (error) => {
       this.isClicked = false;

     });



  }

  presentLoader() {
    let loader = this.loadingCtrl.create({content: 'Notice was created successfully'});
  
    loader.present();
    setTimeout( () => {
      loader.dismiss();
      this.navCtrl.pop();
    },1500);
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


}
