import { Component } from '@angular/core';
import {
  AlertController,
  LoadingController,
  ModalController,
  NavController,
  NavParams,
  Platform,
  ToastController
} from 'ionic-angular';
import {DiscardPopupPage} from "../discard-popup/discard-popup";
import {SchoolMailService} from "../../../srvices/school-mail.service";
import {DataService} from "../../../srvices/data.service";
import * as moment from "moment";
import {FormBuilder, Validators} from "@angular/forms";

/**
 * Generated class for the NoticeBoardPage page.
 *
 * See https://ionicframework.com/docs/components/#navigation for more info on
 * Ionic pages and navigation.
 */

@Component({
  selector: 'page-compose-mail',
  templateUrl: 'compose-mail.html',
})
export class ComposeMailPage {
  mailSubject;
  mailRecipients:any;
  mailRecipient;
  isRecipient: boolean = false;
  messageData;
  unregisterBackButtonAction: any;
  threadId;
  userId;
  user;
  teacherUserId;
  teacherName;
  courserTeacherDTOId;
  disabled = false;
  tabBarElement;
  mailBody;

  courseList: any;
  studentList: any;
  mailObj: any;
  meetingDate: any;
  meetingTime: any;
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
  teacherMap;
  teacherNameArray = [];
  teacherMapWithId;
  mailSubjectDisabled = false;
  isAdminMsg;
  mailSubjectToSend;
  constructor(public navCtrl: NavController, public navParams: NavParams,
              private platform: Platform,
              private schoolMailService: SchoolMailService,
              private ds: DataService,
              private formBuilder: FormBuilder,
              private alertCtrl: AlertController,
              private toastCtrl: ToastController,
              private loadingCtrl: LoadingController,
              private modalCtrl: ModalController) {
    if (this.navParams.get('title')) {
      this.mailSubjectToSend = this.navParams.get('title');
      this.mailSubject = 'Re: ' + this.navParams.get('title');
      this.mailSubjectDisabled = true;
    }


    if ( this.navParams.get('recipient')) {
      this.mailRecipient = this.navParams.get('recipient');
      this.isRecipient = true;
    }
    if(this.navParams.get('threadId')) {
      this.threadId= this.navParams.get('threadId');
    }
    if(this.navParams.get('toUserId')) {
      this.teacherUserId= this.navParams.get('toUserId');
    }
    this.user = this.ds.getUser();
    this.userId = this.user['userId'];
    if (this.navParams.get('isAdminMsg')) {
      this.isAdminMsg = this.navParams.get('isAdminMsg');
      this.teacherUserId = this.user['mainSchoolInfoUserId'];
    }

    if (this.navParams.get('recipient')) {
      this.mailRecipient = this.navParams.get('recipient');
      this.teacherName = this.navParams.get('teacherName');
    }
    if (this.navParams.get('teacherUserId')) {
      this.teacherUserId = this.navParams.get('teacherUserId');
      this.courserTeacherDTOId = this.navParams.get('courserTeacherDTOId');
      this.disabled = true;
    }
    this.tabBarElement = document.querySelector('ion-tabs .tabbar');
    this.user = this.ds.getUser();
    this.mailRecipients = this.user.studentCourses;
    this.populateTeacher();
    if (this.threadId || this.isAdminMsg) {
      this.mailObj = this.formBuilder.group({
        mailSubject: ['', Validators.required],
        mailBody: ['', Validators.required]
      });
    } else {
      this.mailObj = this.formBuilder.group({
        subject: ['', Validators.required],
        teacherName: ['', Validators.required],
        mailSubject: ['', Validators.required],
        mailBody: ['', Validators.required]
      });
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


  ionViewWillEnter() {
    if(this.tabBarElement) {
      this.tabBarElement.style.display = 'none';
    }
    if (!this.threadId) {
      // this.getStudentStandard();
      this.mailRecipients = this.user.studentCourses;
    }
    this.initializeBackButtonCustomHandler();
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

  initializeBackButtonCustomHandler() {
    this.unregisterBackButtonAction = this.platform.registerBackButtonAction((event) => {
      console.log('Prevent Back Button Page Change');

      this.discardMail();
    }, 101); // Priority 101 will override back button handling (we set in app.component.ts) as it is bigger then priority 100 configured in app.component.ts file */
  }
  ionViewDidEnter() {
  }

  ionViewWillLeave() {
    this.unregisterBackButtonAction && this.unregisterBackButtonAction();
    if(this.tabBarElement) {
      this.tabBarElement.style.display = 'flex';
    }
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad NoticeBoardPage');
  }


  discardMail() {
    let alert = this.alertCtrl.create({
      title: 'Discard?',
      message: 'Do you want to discard the Email?',
      buttons: [{
        text: 'CONTINUE',
        handler: () => {
          console.log('Confirm Cancel');
        }
      },
        {
          text: 'DISCARD',
          cssClass: 'red-color-button',
          handler: () => {
            this.navCtrl.pop();
          }
        }
      ]
    });
    alert.present();


   /*let modalRef = this.modalCtrl.create(DiscardPopupPage);
   modalRef.present();
   modalRef.onDidDismiss( (data) => {
     if (data && data.data) {
        if (data.data === 'discard') {
          this.navCtrl.pop();
        }
     }
   } );*/
  }



  sendMail() {
    this.isClicked = true;
    if (this.threadId ) {
     this.replyMail()
    } else {
      this.schoolMailService.createMessage('PERSONAL', this.mailSubject, this.mailBody, this.teacherUserId, this.userId, this.isAdminMsg)
        .subscribe((data) => {
          this.isClicked = false;
          this.presentLoader();
        }, (error) => {
          this.isClicked = false;

        });
    }
  }

  presentLoader(length?) {
    let toaster = this.toastCtrl.create( {
      message: 'Message was sent successfully',
      duration: 1500,
      position: 'top'
    });
    toaster.present();
    if (length) {
      this.navCtrl.popTo(this.navCtrl.getByIndex(this.navCtrl.length()-length));
    } else {
      this.navCtrl.pop();
    }
  }

  replyMail() {
    this.schoolMailService.replyMessage(this.mailSubjectToSend, this.mailBody, this.teacherUserId, this.threadId, this.userId )
      .subscribe( ( data) => {
        this.isClicked = false;
        this.presentLoader(3);
      }, (error) => {
        this.isClicked = false;
      });
  }

  selectRecipient(recipient) {
    this.mailRecipient = recipient.teacher.userId;
    this.isRecipient= true;
  }

}
