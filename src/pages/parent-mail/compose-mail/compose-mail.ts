import { Component } from '@angular/core';
import { ModalController, NavController, NavParams, Platform} from 'ionic-angular';
import {DiscardPopupPage} from "../discard-popup/discard-popup";
import {SchoolMailService} from "../../../srvices/school-mail.service";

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
  mailDescription = '';
  unregisterBackButtonAction: any;
  threadId;
  constructor(public navCtrl: NavController, public navParams: NavParams,
              private platform: Platform,
              private schoolMailService: SchoolMailService,
              private modalCtrl: ModalController) {
    if (this.navParams.get('title')) {
      this.mailSubject = this.navParams.get('title');
    }
    if ( this.navParams.get('recipient')) {
      this.mailRecipient = this.navParams.get('recipient');
      this.isRecipient = true;
    }
    if(this.navParams.get('threadId')) {
      this.threadId= this.navParams.get('threadId');
    }
  }

  ionViewWillEnter() {
    if (!this.threadId) {
      this.getStudentStandard();
    }
  }

  getStudentStandard() {
    this.schoolMailService.getStudentStandardByStudentId()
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
  }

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
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad NoticeBoardPage');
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
    if (this.threadId ) {
     this.replyMail()
    } else {
      this.schoolMailService.createMessage('PERSONAL', this.mailSubject, this.mailDescription, this.mailRecipient)
        .subscribe((data) => {
          this.navCtrl.pop();
        }, (error) => {

        });
    }
  }

  replyMail() {
    this.schoolMailService.replyMessage(this.mailSubject, this.mailDescription, 5, this.threadId, 1 )
      .subscribe( ( data) => {
        this.navCtrl.popTo(this.navCtrl.getByIndex(this.navCtrl.length()-3));
      }, (error) => {

      });
  }

  selectRecipient(recipient) {
    this.mailRecipient = recipient.teacher.userId;
    this.isRecipient= true;
  }

}
