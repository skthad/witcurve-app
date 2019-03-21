import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams } from 'ionic-angular';
import {ComposeMailPage} from "../compose-mail/compose-mail";
import {MailDataPage} from "../mail-data/mail-data";
import {SchoolMailService} from "../../../srvices/school-mail.service";
import {DataService} from "../../../srvices/data.service";
import {ParentService} from "../../../srvices/parent.service";

/**
 * Generated class for the NoticeBoardPage page.
 *
 * See https://ionicframework.com/docs/components/#navigation for more info on
 * Ionic pages and navigation.
 */

@Component({
  selector: 'page-direct-messages',
  templateUrl: 'direct-messages.html',
})
export class DirectMessagesPage {
  receivedMessageData = [
    // {
    //   title: 'Please dont let students to bring valuables - Principal 1',
    //   desc: 'School principal Mrcard-div.Balaji has announced in the school assembly that students are not allowed to bring any valuable items such as gold',
    //   postedBy: 'Teacher',
    //   imgUrl: '../assets/imgs/logo.png',
    // },
    {
      title: 'Poor Academic Performance',
      read: false,
      messageArray : [
        {

          desc: 'Dear Parents/Guardian, Mr.Balaji has announced in the school assembly ' +
          'that students are not allowed to bring any valuable items such as gold as they can come into school',
          postedBy: 'English Teacher',
          date: '05-11-2018',
          imgUrl: null,
        }, {
          desc: 'Dear Sir, My ward has been announced in the school assembly ' +
          'that students are not allowed to bring any valuable items such as gold as they can come into school',
          postedBy: 'You',
          date: '05-11-2018',
          imgUrl: null,
        }, {
          desc: 'Dear Parents/Guardian, Mr.Balaji has announced in the school assembly ' +
          'that students are not allowed to bring any valuable items such as gold as they can come into school',
          postedBy: 'English Teacher',
          date: '05-11-2018',
          imgUrl: null,
        }
      ]
    }, {
      title: 'term fees are due',
      read: false,
      messageArray : [
        {
          desc: 'Dear Parent/Guardian, I am obliged to bring to your kind notice that has announced in the school assembly that students ' +
          'are not allowed to bring any valuable items such as gold',
          postedBy: 'Administration',
          date: '04-11-2018',
          imgUrl: '',
        }
      ]
    }, {
      title: 'Poor Academic Performance',
      read: true,
      messageArray : [
        {
          desc: 'Dear Parents/Guardian, Mr.Balaji has announced in the school assembly ' +
          'that students are not allowed to bring any valuable items such as gold as they can come into school',
          postedBy: 'English Teacher',
          date: '03-11-2018',
          imgUrl: null
        }
      ]
    },
    {
      title: 'Poor Academic Performance',
      read: true,
      messageArray : [ {

        desc: 'Dear Parents/Guardian, Mr.Balaji has announced in the school assembly ' +
        'that students are not allowed to bring any valuable items such as gold as they can come into school',
        postedBy: 'English Teacher',
        date: '03-11-2018',
        imgUrl: null
      }]

    },
    {
      title: 'Poor Academic Performance',
      read: true,
      messageArray : [
        {
          desc: 'Dear Parents/Guardian, Mr.Balaji has announced in the school assembly ' +
          'that students are not allowed to bring any valuable items such as gold as they can come into school',
          postedBy: 'English Teacher',
          date: '02-11-2018',
          imgUrl: null
        }
      ]
    },
    {
      title: 'Poor Academic Performance',
      read: true,
      messageArray : [
        {
          desc: 'Dear Parents/Guardian, Mr.Balaji has announced in the school assembly ' +
          'that students are not allowed to bring any valuable items such as gold as they can come into school',
          postedBy: 'English Teacher',
          date: '01-11-2018',
          imgUrl: null
        }
      ]
    }
  ];

  sentMessageData = [
    // {
    //   title: 'Please dont let students to bring valuables - Principal 1',
    //   desc: 'School principal Mrcard-div.Balaji has announced in the school assembly that students are not allowed to bring any valuable items such as gold',
    //   postedBy: 'Teacher',
    //   imgUrl: '../assets/imgs/logo.png',
    // },
    {
      title: 'Academic Performance',
      read: true,
      messageArray: [
        {

          desc: 'Dear Parents/Guardian, Mr.Balaji has announced in the school assembly ' +
          'that students are not allowed to bring any valuable items such as gold as they can come into school',
          postedBy: 'Administration',
          date: '03-11-2018',
          imgUrl: null,
        },
        {

          desc: 'Dear Sir, Kindly see, Mr.Balaji has announced in the school assembly ' +
          'that students are not allowed to bring any valuable items such as gold as they can come into school',
          postedBy: 'You',
          sentTo: 'Maths Teacher',
          date: '03-11-2018',
          imgUrl: null
        }
      ]
    },{
      title: 'term fees are due',
      read: true,
      messageArray : [
        {

          desc: 'Dear Parent/Guardian, I am obliged to bring to your kind notice that has announced in the school assembly that students ' +
          'are not allowed to bring any valuable items such as gold',
          postedBy: 'You',
          sentTo: 'Maths Teacher',
          date: '04-11-2018',
          imgUrl: '',
        }
      ]
    }, {
      title: 'Poor Academic Performance',
      read: true,
      messageArray : [
        {
          desc: 'Dear Parents/Guardian, Mr.Balaji has announced in the school assembly ' +
          'that students are not allowed to bring any valuable items such as gold as they can come into school',
          postedBy: 'You',
          sentTo: 'Science Teacher',
          date: '03-11-2018',
          imgUrl: null,
        }
      ]
    }, {
      title: 'Poor Academic Performance',
      read: true,
      messageArray: [
        {
          desc: 'Dear Parents/Guardian, Mr.Balaji has announced in the school assembly ' +
          'that students are not allowed to bring any valuable items such as gold as they can come into school',
          postedBy: 'You',
          date: '05-11-2018',
          imgUrl: null
        }, {
          desc: 'Dear Sir, Mr.Balaji has announced in the school assembly ' +
          'that students are not allowed to bring any valuable items such as gold as they can come into school',
          postedBy: 'You',
          sentTo: 'English Teacher',
          date: '05-11-2018',
          imgUrl: null
        }
      ]
    }

  ];
  isReceived: boolean = true;
  messageData;
  userId;
  user;
  viewType = 'receive';

  constructor(public navCtrl: NavController, public navParams: NavParams,
              private ds: DataService,
              private parentService: ParentService,
              private schoolMailService: SchoolMailService) {
    this.user = this.ds.getUser();
    this.userId = this.user['userId'];
  }

  ionViewDidEnter() {
    // this.messageData = this.receivedMessageData;
  }

  swipeFunction(event) {
    console.log(event.direction);
    if (this.isReceived  && event.direction === 2) {
      this.toggle('sent');
    } else if (!this.isReceived && event.direction === 4) {
      this.toggle('receive')
    }
  }

  ionViewWillEnter() {
    this.getInboxMsgs();
    this.getOutboxMsgs();
    this.isReceived=true;
    this.viewType = 'receive';
  }

  getInboxMsgs() {
    this.schoolMailService.getMessageThread('inbox', 'PERSONAL', this.userId)
      .subscribe( (data) => {
        this.receivedMessageData = data['content'];
        this.messageData = this.receivedMessageData;
      }, (error) => {
        console.log(error);
      });
  }

  getOutboxMsgs() {
    this.schoolMailService.getMessageThread('outbox', 'PERSONAL', this.userId)
      .subscribe( (data) => {
        this.sentMessageData = data['content'];
      }, (error) => {
        console.log(error);
      });
  }

  inboxCreatedBy(messageDTO) {
    for (var i = messageDTO.length-1; i>=0; i-- ) {
      if (messageDTO[i].toUserId === this.user['userId']) {
        return messageDTO[i].fromUserName;
      }
    }
  }

  outboxCreatedBy(messageDTO) {
    for (var i = messageDTO.length-1; i>=0; i-- ) {
      if (messageDTO[i].fromUserId === this.user['userId']) {
        return messageDTO[i].toUserName;
      }
    }
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad NoticeBoardPage');
  }


  showCompleteMessage(message: any) {
    if(message){
        this.navCtrl.push(MailDataPage, {msgData: message,
        msgType: 'direct'});
    }
  }
  segmentChanged($event) {
    this.toggle($event.value);
  }

  toggle(data) {
    this.viewType = data;
    if (data === 'receive') {
      this.isReceived = true;
      this.messageData = this.receivedMessageData;
    } else {
      this.isReceived = false;
      this.messageData = this.sentMessageData;
    }
  }

  composeNewMail() {
    this.navCtrl.push(ComposeMailPage, {mailSubject: ''});
  }



}
