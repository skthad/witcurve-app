import { Component } from '@angular/core';
import { ModalController, NavController, NavParams, Platform} from 'ionic-angular';
import {DiscardPopupPage} from "../discard-popup/discard-popup";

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
  mailDescription = '';
  unregisterBackButtonAction: any;
  constructor(public navCtrl: NavController, public navParams: NavParams,
              private platform: Platform,
              private modalCtrl: ModalController) {
    this.mailSubject = this.navParams.get('mailSubject');
  }

  ionViewWillEnter() {

  }

  initializeBackButtonCustomHandler() {
    this.unregisterBackButtonAction = this.platform.registerBackButtonAction((event) => {
      console.log('Prevent Back Button Page Change');

      this.discardMail();
    }, 101); // Priority 101 will override back button handling (we set in app.component.ts) as it is bigger then priority 100 configured in app.component.ts file */
  }
  ionViewDidEnter() {
    this.messageData = this.receivedMessageData;
  }

  ionViewWillLeave() {
    this.unregisterBackButtonAction && this.unregisterBackButtonAction();
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad NoticeBoardPage');
  }


  showCompleteMessage(message: any) {
    if(message){

    }
  }

  toggle(data) {
    if (data === 'receive') {
      this.isReceived = true;
      this.messageData = this.receivedMessageData;
    } else {
      this.isReceived = false;
      this.messageData = this.sentMessageData;
    }
  }

  discardMail() {
   let modalRef = this.modalCtrl.create(DiscardPopupPage);
   modalRef.present();
   modalRef.onDidDismiss( (data) => {
     if (data && data.data) {
        if (data.data === 'discard') {
          this.navCtrl.pop();
        }
     }
   } );
  }

  sendMail() {

  }

}
