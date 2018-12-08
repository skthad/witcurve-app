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
  mailRecipients =[
    "Administration", "Class Teacher", "Science Teacher", "Telugu Teacher", "Mathematics Teacher", "Hindi Teacher"
  ];
  mailRecipient;
  isRecipient: boolean = false;
  messageData;
  mailDescription = '';
  unregisterBackButtonAction: any;
  constructor(public navCtrl: NavController, public navParams: NavParams,
              private platform: Platform,
              private modalCtrl: ModalController) {
    if (this.navParams.get('title')) {
      this.mailSubject = this.navParams.get('title');
    }
    if ( this.navParams.get('recipient')) {
      this.mailRecipient = this.navParams.get('recipient');
      this.isRecipient = true;
    }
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

  selectRecipient(recipient) {
    this.mailRecipient = recipient;
    this.isRecipient= true;
  }

}
