import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
import {ParentMailPage} from "./parent-mail";
import {GroupMessagesPage} from "./group-messages/group-messages";
import {DirectMessagesPage} from "./direct-messages/direct-messages";
import {ComposeMailPage} from "./compose-mail/compose-mail";
import {DiscardPopupPage} from "./discard-popup/discard-popup";
import {MailDataPage} from "./mail-data/mail-data";

@NgModule({
  declarations: [
    GroupMessagesPage,
    DirectMessagesPage,
    ComposeMailPage,
    MailDataPage,
    DiscardPopupPage
  ],
  imports: [
    IonicPageModule.forChild(ParentMailPage),
  ],
  entryComponents : [
    GroupMessagesPage,
    DirectMessagesPage,
    ComposeMailPage,
    MailDataPage,
    DiscardPopupPage
  ]
})
export class ParentMailPageModule {}
