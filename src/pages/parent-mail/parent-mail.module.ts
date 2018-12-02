import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
import {ParentMailPage} from "./parent-mail";
import {GroupMessagesPage} from "./group-messages/group-messages";
import {DirectMessagesPage} from "./direct-messages/direct-messages";
import {ComposeMailPage} from "./compose-mail/compose-mail";
import {DiscardPopupPage} from "./discard-popup/discard-popup";

@NgModule({
  declarations: [
    GroupMessagesPage,
    DirectMessagesPage,
    ComposeMailPage,
    DiscardPopupPage
  ],
  imports: [
    IonicPageModule.forChild(ParentMailPage),
  ],
  entryComponents : [
    GroupMessagesPage,
    DirectMessagesPage,
    ComposeMailPage,
    DiscardPopupPage
  ]
})
export class ParentMailPageModule {}
