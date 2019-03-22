import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
import {ParentMailPage} from "./parent-mail";
import {GroupMessagesPage} from "./group-messages/group-messages";
import {DirectMessagesPage} from "./direct-messages/direct-messages";
import {ComposeMailPage} from "./compose-mail/compose-mail";
import {DiscardPopupPage} from "./discard-popup/discard-popup";
import {MailDataPage} from "./mail-data/mail-data";
import {SchoolMailService} from "../../srvices/school-mail.service";
import {MeetingRequestPage} from "./meeting-request/meeting-request";

@NgModule({
  declarations: [
    GroupMessagesPage,
    DirectMessagesPage,
    ComposeMailPage,
    MailDataPage,
    MeetingRequestPage,
    DiscardPopupPage,
    ParentMailPage
  ],
  imports: [
    IonicPageModule.forChild(ParentMailPage),
  ],
  providers : [
    SchoolMailService
  ],
  entryComponents : [
    GroupMessagesPage,
    DirectMessagesPage,
    ComposeMailPage,
    MailDataPage,
    MeetingRequestPage,
    DiscardPopupPage,
    ParentMailPage
  ]
})
export class ParentMailPageModule {}
