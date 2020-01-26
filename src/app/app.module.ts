import { NgModule, ErrorHandler } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { IonicApp, IonicModule, IonicErrorHandler } from 'ionic-angular';
import { MyApp } from './app.component';

import { DashboardPage } from "../pages/dashboard/dashboard";
import { LoginPage } from "../pages/login/login";
import { HomePage } from '../pages/home/home';
import { RequestOtpPage } from '../pages/request-otp/request-otp';
import { TabsPage } from '../pages/tabs/tabs';

import { StatusBar } from '@ionic-native/status-bar';
import { SplashScreen } from '@ionic-native/splash-screen';
import {RoundProgressModule} from "angular-svg-round-progressbar";
import {CalenderPage} from "../pages/calender/calender-view";
import { ProfilePage } from '../pages/profile/profile';
import {SubjectsPage} from "../pages/subjects/subjects";
import {SubjectDetailPage} from "../pages/subject-detail/subject-detail";
import { AttendancePage } from '../pages/attendance/attendance';
import { Ng2GoogleChartsModule } from 'ng2-google-charts';
import {NoticeBoardPage} from "../pages/notice-board/notice-board";
import {NoticeBoardDetailsPage} from "../pages/notice-board-details/notice-board-details";
import {AnalyticsPage} from "../pages/analytics/analytics";
import { TeachersHomepagePage } from '../pages/teachers-homepage/teachers-homepage';
import { TeachersNoteModalPage } from '../pages/teachers-note-modal/teachers-note-modal';
import { TeachersAnnouncementPage } from '../pages/teachers-announcement/teachers-announcement';
import {Ng2Webstorage} from 'ngx-webstorage';
import { IonicStorageModule } from '@ionic/storage';
import {DataService} from "../srvices/data.service";
import { LeaveletterPage } from '../pages/leaveletter/leaveletter';
import { ApplyleavePage } from '../pages/applyleave/applyleave';
import { LeaveSubmitPage } from '../pages/leave-submit/leave-submit';
import { TeacherService } from '../srvices/teacher.service';
import {HTTP_INTERCEPTORS, HttpClient} from '@angular/common/http';
import { HttpClientModule } from '@angular/common/http';
import {AnnouncementParent} from "../pages/modals/announcement-parent/announcement-parent";
import {SelectRolePage} from "../pages/select-role/select-role";
import {LoginLogo} from "../components/login-logo/login-logo";
import {TabsTeacherPage} from "../pages/tabs-teachers/tabs-teacher";
import {SetPasswordPage} from "../pages/set-password/set-password";
import {ParentDiaryService} from "../srvices/parent-diary.service";
import {InterceptorProvider} from "../providers/interceptor.provider";
import { TeacherClassesPage } from '../pages/teacher-classes/teacher-classes';
import { StudentsListPage } from '../pages/students-list/students-list';
import { StudentProfilePage } from '../pages/student-profile/student-profile';
import { AttendanceListPage } from '../pages/attendance-list/attendance-list';
import {InfiniteScrollModule} from "ngx-infinite-scroll";
import { TeacherMailHomePage } from '../pages/teacher-mail-home/teacher-mail-home';
import {ParentMailPageModule} from "../pages/parent-mail/parent-mail.module";
import { TPersonalMesssagePage } from '../pages/t-personal-messsage/t-personal-messsage';
import { TProfilePage } from '../pages/t-profile/t-profile';
import {NoticeService} from "../srvices/notice.service";
import {ParentService} from "../srvices/parent.service";
import {ScreenOrientation} from "@ionic-native/screen-orientation";
import {EventService} from "../srvices/event.service";
import { TGlobalProvider } from '../providers/t-global/t-global';
import { TMessageThreadPage } from '../pages/t-message-thread/t-message-thread';
import {PasswordLoginPage} from "../pages/password-login/password-login";
import { TComposeMailPage } from '../pages/t-compose-mail/t-compose-mail';
import { TReplyMailPage } from '../pages/t-reply-mail/t-reply-mail';
import { TMbAnnouncementsPage } from '../pages/t-mb-announcements/t-mb-announcements';
import { TMeetingRequestsPage } from '../pages/t-meeting-requests/t-meeting-requests';
import { TNoticeBoardPage } from '../pages/t-notice-board/t-notice-board';
import { TCalendarPage } from '../pages/t-calandar/t-calendar';
import { TPasswordResetPage } from '../pages/t-password-reset/t-password-reset';
import {PasswordResetPage} from "../pages/password-reset/password-reset";
import { TApplyLeavePage } from '../pages/t-apply-leave/t-apply-leave';
import { TLeaveLetterPage } from '../pages/t-leave-letter/t-leave-letter';
import {TCreateNoticePage} from "../pages/t-create-notice/t-create-notice";
import {CalendarModule} from "ion2-calendar";
import {AttendanceDetailsPage} from "../pages/attendance-details/attendance-details";
import {LZStringModule, LZStringService} from "ng-lz-string";
import {SwitchUserPage} from "../pages/modals/switch-user/switch-user";
import {TeachersAddEventPage} from "../pages/teacher-add-event/teachers-add-event";
import { BrowserAnimationsModule } from "@angular/platform-browser/animations";
import { MatButtonModule, MatCardModule, MatTabsModule, MatChipsModule, MatIconModule, MatToolbarModule, MatDatepickerModule, MatFormFieldModule, MatNativeDateModule } from "@angular/material";
import {MarksService} from "../srvices/marks.service";
import {CalendarWitcurveModule} from "../components/calendar/calendar.module";
import {ParentMailPage} from "../pages/parent-mail/parent-mail";
import {EditAssignmentTestPage} from "../pages/edit-assignment-test/edit-assignment-test";
import {TestAssignmentModalPage} from "../pages/modals/test-assignment-modal/test-assignment-modal";
import {FeedbackFormPage} from "../pages/feedback-form/feedback-form";
import {InAppBrowser} from "@ionic-native/in-app-browser";
import {PaymentsPage} from "../pages/payments/payments";
import {Keyboard} from "@ionic-native/keyboard/ngx";
import {TSyllabusPage} from "../pages/t-syllabus/t-syllabus";
import {TermsAndConditionPage} from "../pages/terms-and-condition/terms-and-condition";
import {PrivacyPolicyPage} from "../pages/privacy-policy/privacy-policy";
import {TermsPoliciesPopup} from "../pages/modals/terms-policies-popup/terms-policies-popup";
import {CommonService} from "../srvices/common.service";
import {Deeplinks} from "@ionic-native/deeplinks";
import {RefundCancellationPolicyPage} from "../pages/refund-cancellation-policy/refund-cancellation-policy";
import {ContactUsPage} from "../pages/contact-us/contact-us";
import {LocalNotifications} from "@ionic-native/local-notifications";
import {TimetablePage} from "../pages/timetable/timetable";
import {FCM} from "@ionic-native/fcm";
import { File } from '@ionic-native/file';
import { FileOpener } from '@ionic-native/file-opener';
import {FirebaseAnalytics} from "@ionic-native/firebase-analytics";
import {CustomAnalyticsService} from "../srvices/custom-analytics.service";





const components = [MyApp,
  DashboardPage,
  AnnouncementParent,
  LoginPage,
  AttendanceDetailsPage,
  RequestOtpPage,
  HomePage,
  FeedbackFormPage,
  EditAssignmentTestPage,
  CalenderPage,
  ProfilePage,
  SubjectsPage,
  SubjectDetailPage,
  AttendancePage,
  NoticeBoardPage,
  AnalyticsPage,
  TimetablePage,
  TeachersHomepagePage,
  TeachersNoteModalPage,
  TeachersAnnouncementPage,
  LeaveletterPage,
  ApplyleavePage,
  LeaveSubmitPage,
  TabsPage,
  NoticeBoardDetailsPage,
  SelectRolePage,
  LoginLogo,
  TabsTeacherPage,
  SetPasswordPage,
  TeacherClassesPage,
  StudentsListPage,
  StudentProfilePage,
  AttendanceListPage,
  TeacherMailHomePage,
  TPersonalMesssagePage,
  TMessageThreadPage,
  PasswordLoginPage,
  TComposeMailPage,
  TReplyMailPage,
  TMeetingRequestsPage,
  TMbAnnouncementsPage,
  TNoticeBoardPage,
  TCalendarPage,
  TApplyLeavePage,
  TLeaveLetterPage,
  TPasswordResetPage,
  TSyllabusPage,
  PasswordResetPage,
  TCreateNoticePage,
  PaymentsPage,
  TestAssignmentModalPage,
  TeachersAddEventPage,
  SwitchUserPage,
  TermsAndConditionPage,
  TermsPoliciesPopup,
  PrivacyPolicyPage,
  RefundCancellationPolicyPage,
  ContactUsPage,
  TProfilePage];

@NgModule({
  declarations: [
    ...components
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    MatButtonModule,
    MatCardModule,
    MatTabsModule,
    MatChipsModule,
    MatIconModule,
    MatToolbarModule,
    MatDatepickerModule,
    MatFormFieldModule,
    MatNativeDateModule,
    RoundProgressModule,
    Ng2GoogleChartsModule,
    Ng2Webstorage,
    HttpClientModule,
    InfiniteScrollModule,
    ParentMailPageModule,
    CalendarModule,
    CalendarWitcurveModule,
    LZStringModule,
    IonicStorageModule.forRoot(),
    IonicModule.forRoot(MyApp,{
      menuType: 'push',
      swipeBackEnabled: true,
      platforms: {
        ios: {
          menuType: 'overlay'
        }
      }
    })
  ],
  bootstrap: [IonicApp],
  entryComponents: [
    ...components
  ],
  providers: [
    StatusBar,
    SplashScreen,
    DataService,
    TeacherService,
    ParentDiaryService,
    NoticeService,
    ParentService,
    EventService,
    CustomAnalyticsService,
    MarksService,
    CommonService,
    ScreenOrientation,
    File,
    FileOpener,
    InAppBrowser,
    Keyboard,
    FirebaseAnalytics,
    FCM,
    Deeplinks,
    HttpClient,
    LocalNotifications,
    LZStringService,
    {provide: ErrorHandler, useClass: IonicErrorHandler},
    {provide: HTTP_INTERCEPTORS, useClass: InterceptorProvider, multi: true},
    TGlobalProvider
  ]
})
export class AppModule {}
