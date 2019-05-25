import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams } from 'ionic-angular';
import {SchoolMailService} from "../../../srvices/school-mail.service";
import {MailDataPage} from "../mail-data/mail-data";
import {DataService} from "../../../srvices/data.service";

/**
 * Generated class for the NoticeBoardPage page.
 *
 * See https://ionicframework.com/docs/components/#navigation for more info on
 * Ionic pages and navigation.
 */

@Component({
  selector: 'page-group-messages',
  templateUrl: 'group-messages.html',
})
export class GroupMessagesPage {
  messageDatas = [
    // {
    //   title: 'Please dont let students to bring valuables - Principal 1',
    //   desc: 'School principal Mrcard-div.Balaji has announced in the school assembly that students are not allowed to bring any valuable items such as gold',
    //   postedBy: 'Teacher',
    //   imgUrl: '../assets/imgs/logo.png',
    // },
    {
      title: 'Poor Academic Performance',
      desc: 'Dear Parents/Guardian, Mr.Balaji has announced in the school assembly ' +
        'that students are not allowed to bring any valuable items such as gold as they can come into school',
      postedBy: 'English Teacher',
      date: '05-11-2018',
      imgUrl: null,
      read: false
    }, {
      title: 'term fees are due',
      desc: 'Dear Parent/Guardian, I am obliged to bring to your kind notice that has announced in the school assembly that students ' +
        'are not allowed to bring any valuable items such as gold',
      postedBy: 'Administration',
      date: '04-11-2018',
      imgUrl: '',
      read: false
    }, {
      title: 'Poor Academic Performance',
      desc: 'Dear Parents/Guardian, Mr.Balaji has announced in the school assembly ' +
      'that students are not allowed to bring any valuable items such as gold as they can come into school',
      postedBy: 'English Teacher',
      date: '03-11-2018',
      imgUrl: null,
      read: true
    },
    {
      title: 'Poor Academic Performance',
      desc: 'Dear Parents/Guardian, Mr.Balaji has announced in the school assembly ' +
      'that students are not allowed to bring any valuable items such as gold as they can come into school',
      postedBy: 'English Teacher',
      date: '03-11-2018',
      imgUrl: null,
      read: true
    },
    {
      title: 'Poor Academic Performance',
      desc: 'Dear Parents/Guardian, Mr.Balaji has announced in the school assembly ' +
      'that students are not allowed to bring any valuable items such as gold as they can come into school',
      postedBy: 'English Teacher',
      date: '02-11-2018',
      imgUrl: null,
      read: true
    },
    {
      title: 'Poor Academic Performance',
      desc: 'Dear Parents/Guardian, Mr.Balaji has announced in the school assembly ' +
      'that students are not allowed to bring any valuable items such as gold as they can come into school',
      postedBy: 'English Teacher',
      date: '01-11-2018',
      imgUrl: null,
      read: true
    }
  ];

  messageData: any;
  userId;

  constructor(public navCtrl: NavController, public navParams: NavParams,
              private ds: DataService,
              private schoolMailService: SchoolMailService) {
    this.userId = this.ds.getUser()['userId'];
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad NoticeBoardPage');
  }

  ionViewWillEnter() {
   this.getGroupMessages();
  }

  getGroupMessages() {
    this.schoolMailService.getMessageThread('inbox', 'SUBJECT_NOTE', this.userId, false)
      .subscribe( (data) => {
        this.messageData = data['content'];
      }, (error) => {

      });
  }


  showCompleteMessage(message: any) {
    this.navCtrl.push(MailDataPage, {
      msgData: message,
      msgType: 'group'
    });
  }

}
