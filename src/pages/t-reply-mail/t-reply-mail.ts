import { Component } from '@angular/core';
import {IonicPage, NavController, NavParams, ToastController, ViewController} from 'ionic-angular';
import { FormBuilder, Validators } from '@angular/forms';
import { TGlobalProvider } from '../../providers/t-global/t-global';
import { TeacherService } from '../../srvices/teacher.service';
import {DataService} from "../../srvices/data.service";

/**
 * Generated class for the TReplyMailPage page.
 *
 * See https://ionicframework.com/docs/components/#navigation for more info on
 * Ionic pages and navigation.
 */

@IonicPage()
@Component({
  selector: 'page-t-reply-mail',
  templateUrl: 't-reply-mail.html',
})
export class TReplyMailPage {

  threadId: any;
  replyToUserId: any;
  receiverUserName: any;
  replyObj: any;
  mailSubject: any;
  mailBody: any;
  replyMessageBody = {
    "subject": "Subject",
    "body": "Body",
    "fromUserId": null,
    "toUserId": null,
    "messageThreadId":null
  };
  teacherId: any;
  teacherUserId: any;
  subject: any;
  thread;
  isClicked= false;
  user;
  constructor(public navCtrl: NavController,
              public navParams: NavParams,
              private viewCtrl: ViewController,
              private ds: DataService,
              public tGlobal: TGlobalProvider, private formBuilder: FormBuilder, public teacherService: TeacherService, private toastCtrl: ToastController) {
    this.user = this.ds.getUser();
    this.teacherId = this.tGlobal.teacherId;
    this.teacherUserId = this.user.userId;
    this.threadId = this.navParams.get('threadId');
    // this.replyToUserId = this.navParams.get('replyToUserId');
    this.receiverUserName = this.navParams.get('fromUserName');
    this.subject = this.navParams.get('subject');
    this.thread = this.navParams.get('thread');
    if (this.thread.fromUserId === this.teacherUserId) {
      this.replyToUserId = this.thread.toUserId;
    } else {
      this.replyToUserId = this.thread.fromUserId;
    }
    this.mailSubject = `RE: ${this.subject}`;
    this.replyObj = this.formBuilder.group({
      mailBody: ['', Validators.required],
      mailSubject: [{value: this.mailSubject, disabled: true}, Validators.required],
    });
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad TReplyMailPage');
  }

  mailForm() {
    this.replyMessageBody.body = this.mailBody;
    this.replyMessageBody.subject = this.subject;
    this.replyMessageBody.fromUserId = this.teacherUserId;
    this.replyMessageBody.toUserId = this.replyToUserId;
    this.replyMessageBody.messageThreadId = this.threadId;
    console.log(this.replyMessageBody);
    this.isClicked = true;
    this.teacherService.replyMessage(this.replyMessageBody).subscribe((res) => {
      this.isClicked = false;
      if(res) {
        console.log(res);
        this.presentToast(res);
      }
    }, (error) => {
      this.isClicked = false;
    })
  }

  discardMail() {
    this.viewCtrl.dismiss();
  }
  presentToast(data) {
    let toast = this.toastCtrl.create({
      message: 'Reply was sent successfully',
      duration: 1500,
      position: 'top'
    });
    toast.present();
    this.viewCtrl.dismiss( {data: data});

  }

}
