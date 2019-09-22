import { DataService } from './data.service';
import { environment } from './../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import * as moment from 'moment';
import { TGlobalProvider } from '../providers/t-global/t-global';

/*
  Generated class for the SrvicesTeacherProvider provider.

  See https://angular.io/guide/dependency-injection for more info on providers
  and Angular DI.
*/
@Injectable()
export class TeacherService {

  serverUrl = environment.API_URL;
  teacherId: number;
  teacherUserId: number;
  // termId ;
  date = moment().format("DD/MM/YYYY");
  date2 = moment().format("YYYY-MM-DD");
  // date2 = '2019-01-18';
  dateAWeekFromNow = moment().add(7, 'days').format("YYYY-MM-DD");
  user: any;

  constructor(private http: HttpClient, public tGlobal: TGlobalProvider,
    private ds: DataService) {
    console.log('Hello TeacherService Provider');
    this.user = this.ds.getUser();
    console.log('this . user', this.user);
    if(this.user) {
      if (this.user['loginType'] === 'Teacher') {
        this.teacherId = this.user['staffId'];
        this.teacherUserId = this.user['userId'];
        // this.termId = this.user['termId'];
        // this.teacherUserId = 4;
      }
    }
    // this.teacherId = 4;
    this.tGlobal.teacherId = this.teacherId;
    // this.teacherUserId = 6;
    this.tGlobal.teacherUserId = this.teacherUserId;
    console.log(`teacher id is set to ${this.teacherId}`);
  }

  //staff details by id
  getStaffDetails(id) {
    const serviceUrl = `${this.serverUrl}/api/staff/${id}`;
    return this.http.get(serviceUrl);
  }

  updateStaff(body) {
    const serviceUrl = `${this.serverUrl}/api/staff`;
    return this.http.put(serviceUrl, body);
  }

  //staff details by username
  getStaffDetailsByUserName(userName) {
    const serviceUrl = `${this.serverUrl}/api/staff/username/${environment.schoolInfoId}-${userName}`;
    return this.http.get(serviceUrl);
  }

  getStudentDetails(id) {
    const serviceUrl = `${this.serverUrl}/api/students/${id}`
    return this.http.get(serviceUrl);
  }

  getClassTeacherByTeacherId() {
    const serviceUrl = `${this.serverUrl}/api/course-teacher/teachers/${this.tGlobal.teacherId}`;
    return this.http.get(serviceUrl);
  }

  getScdByTeacherAndTermId(termId) {
    const serviceUrl = `${this.serverUrl}/api/slot-course-details/teachers/${this.tGlobal.teacherId}?termId=${termId}`;
    return this.http.get<any[]>(serviceUrl);
  }


  getScdByStandardId(standarId) {
    const serviceUrl = `${this.serverUrl}/api/slot-course-details/standards/${standarId}`;
    return this.http.get<any[]>(serviceUrl);
  }
  // get a list of all the courses by a teacher in a given term
  getCourseTeacherByTeacherId(staffId, termId) {
    const serviceUrl = `${this.serverUrl}/api/course-teacher/teachers/${staffId}?termId=${termId}`;
    return this.http.get<any[]>(serviceUrl);
  }
  //Please do not use this function in final build (figure out teacher auth)
  authenticateWithoutOTP() {
    const serviceUrl = `${this.serverUrl}/api/authenticate`;
    return this.http.post(serviceUrl, {
      "username": "staff",
      "password": "witcurve"
    });
  }

  // get student list by class id
  getStudentsByStandardId(id) {
    const serviceUrl = `${this.serverUrl}/api/student-standard/standards/${id}`;
    return this.http.get<any[]>(serviceUrl);
  }

  getStudentsByStandardIdAndCourseId(standardId, courseId) {
    const serviceUrl = `${this.serverUrl}/api/student-standard/standards/${standardId}?courseId=${courseId}`;
    return this.http.get<any[]>(serviceUrl);
  }

  dailyUpdateService(dairyNote, schoolInfoId) {
    console.log(dairyNote);
    const url = `${this.serverUrl}/api/events`;
    return this.http.post(url, [dairyNote], {params : {schoolInfoId}});
  }

  updateDailyEvent(dairyNote, schoolInfoId) {
    const url = `${this.serverUrl}/api/events`;
    return this.http.put(url, [dairyNote], {params : {schoolInfoId}});
  }

  //check teacher posted events for date
  getAllEventsOnGivenDateForStaff(termId) {
    const serviceUrl = `${this.serverUrl}/api/events/staff/${this.tGlobal.teacherId}?eventDate=${this.date2}&type=DAY&termId=${termId}`;
    return this.http.get<any[]>(serviceUrl);
  }

  //create Attendance
  createAttendance(attendance, schoolInfoId) {
    const serviceUrl = `${this.serverUrl}/api/events`;
    return this.http.post(serviceUrl, attendance, {params: {schoolInfoId}});
  }

  updateAttendance(attendance, schoolInfoId) {
    const serviceUrl = `${this.serverUrl}/api/events`;
    return this.http.put(serviceUrl, attendance, {params: {schoolInfoId}});
  }

  //get attendance
  getAttendanceForAStandardOnADate(standardId, date) {
    const serviceUrl = `${this.serverUrl}/api/events/attendance?fromDate=${date}&toDate=${date}&standardId=${standardId}`;
    return this.http.get<any[]>(serviceUrl);
  }

  getAttendanceForStaff(fromDate, toDate, staffId) {
    const serviceUrl = `${this.serverUrl}/api/events/attendance?fromDate=${fromDate}&toDate=${toDate}&staffId=${staffId}`;
    return this.http.get<any[]>(serviceUrl);
  }

  // mailbox services
  inboxUnreadMessageCount() {
    const serviceUrl = `${this.serverUrl}/api/message-thread/user/${this.tGlobal.teacherUserId}/inbox/count`;
    return this.http.get<any[]>(serviceUrl);
  }

  getPersonalMessageThreads(userId, msgBoxType, isAdminMsg: Boolean) {
    // msgBoxType = inbox || outbox
    let serviceUrl;
    serviceUrl = `${this.serverUrl}/api/message-thread/user/${userId}/${msgBoxType}?type=PERSONAL`;

    if (isAdminMsg) {
      serviceUrl += `&boardAdminMessage=true`
    }
    return this.http.get<any[]>(serviceUrl);
  }

  getSubjectNoteMessageThreads() {
    const serviceUrl = `${this.serverUrl}/api/message-thread/user/${this.tGlobal.teacherUserId}/inbox?type=SUBJECT_NOTE`;
    return this.http.get<any[]>(serviceUrl);
  }

  getMeetingRequestMessageThreads(userId) {
    const serviceUrl = `${this.serverUrl}/api/message-thread/user/${userId}/inbox?type=MEETING_REQUEST`;
    return this.http.get<any[]>(serviceUrl);
  }

  getMessageThreadById(threadId) {
    const serviceUrl = `${this.serverUrl}/api/message-thread/${threadId}`;
    return this.http.get<any[]>(serviceUrl);
  }

  createPersonalMessageThread(messageBody) {
    const serviceUrl = `${this.serverUrl}/api/message-thread`;
    return this.http.post(serviceUrl, messageBody);
  }

  createSubjectNoteMessageThread(messageBody) {
    const serviceUrl = `${this.serverUrl}/api/message-thread`;
    return this.http.post(serviceUrl, messageBody);
  }

  createMeetingRequestMessageThread(messageBody) {
    const serviceUrl = `${this.serverUrl}/api/message-thread`;
    return this.http.post(serviceUrl, messageBody);
  }

  readMessageThread(id) {
    console.log(`read api message id ${id}`);
    const serviceUrl = `${this.serverUrl}/api/message-thread/read/message/${id}`;
    return this.http.patch(serviceUrl, {});
  }

  approveMeetingRequest(id) {
    const serviceUrl = `${this.serverUrl}/api/message-thread/thread-approval/${id}?status=APPROVED`;
    return this.http.patch(serviceUrl, {});
  }

  declineMeetingRequest(id) {
    const serviceUrl = `${this.serverUrl}/api/message-thread/thread-approval/${id}?status=DECLINED`;
    return this.http.patch(serviceUrl, {});
  }


  replyMessage(messageBody) {
    const serviceUrl = `${this.serverUrl}/api/message-thread/reply-message`;
    return this.http.post(serviceUrl, messageBody);
  }

  getAWeekAssignmentsForStaff(staffId, eventStart, eventEnd) {
    const serviceUrl = `${this.serverUrl}/api/events/staff/${staffId}?eventStart=${eventStart}&eventEnd=${eventEnd}&type=ASSIGNMENT`;
    return this.http.get<any[]>(serviceUrl);
  }

  getAWeekTestsForStaff(staffId, eventStart, eventEnd) {
    const serviceUrl = `${this.serverUrl}/api/events/staff/${staffId}?eventStart=${eventStart}&eventEnd=${eventEnd}&type=TEST`;
    return this.http.get<any[]>(serviceUrl);
  }

  getOutboxSubjectNotes() {
    const serviceUrl = `${this.serverUrl}/api/message-thread/user/${this.tGlobal.teacherUserId}/outbox?type=SUBJECT_NOTE`;
    return this.http.get<any[]>(serviceUrl);
  }

  getOutboxMeetingRequests(userId) {
    const serviceUrl = `${this.serverUrl}/api/message-thread/user/${userId}/outbox?type=MEETING_REQUEST`;
    return this.http.get<any[]>(serviceUrl);
  }

  // getAnnouncementsTestAndAssignmentByStaff
  getTestByStaffToday(termId) {
    const serviceUrl = `${this.serverUrl}/api/events/staff/${this.tGlobal.teacherId}?eventDate=${this.date2}&type=TEST&termId=${termId}`;
    return this.http.get<any[]>(serviceUrl);
  }

  getAssignmentByStaffToday(termId) {
    const serviceUrl = `${this.serverUrl}/api/events/staff/${this.tGlobal.teacherId}?eventDate=${this.date2}&type=ASSIGNMENT&termId=${termId}`;
    return this.http.get<any[]>(serviceUrl);
  }

  // getAnnouncementsTestAndAssignmentByStaff
  getAssignmentByStaffOnGivenDate(date, termId) {
    const serviceUrl = `${this.serverUrl}/api/events/staff/${this.tGlobal.teacherId}?eventDate=${date}&type=ASSIGNMENT&termId=${termId}`;
    return this.http.get<any[]>(serviceUrl);
  }

  getTestsByStaffOnGivenDate(date, termId) {
    const serviceUrl = `${this.serverUrl}/api/events/staff/${this.tGlobal.teacherId}?eventDate=${date}&type=TEST&termId=${termId}`;
    return this.http.get<any[]>(serviceUrl);
  }

  // /api/leave-application
  createStaffLeaveApplication (leaveApplicationBody) {
    const serviceUrl = `${this.serverUrl}/api/leave-application`;
    return this.http.post(serviceUrl, leaveApplicationBody);
  }

  getStaffLeaveApplication(staffId, fromDate, toDate) {
    const serviceUrl = `${this.serverUrl}/api/leave-application?staffId=${staffId}&fromDate=${fromDate}&toDate=${toDate}`;
    return this.http.get(serviceUrl);
  }

  getLeaveApplicationForAllStudentInStandard(fromDate, toDate, standardId) {
    const serviceUrl = `${this.serverUrl}/api/leave-application?fromDate=${fromDate}&toDate=${toDate}&standardId=${standardId}`;
    return this.http.get(serviceUrl);
  }

  approveLeaveApplication(applicationId, staffId, statusType) {
    const serviceUrl = `${this.serverUrl}/api/leave-application/${applicationId}?staffId=${staffId}&status=${statusType}`;
    return this.http.patch(serviceUrl, {});
  }

  getAllEventsOnGivenDateForStaffInCalendar(date, staffId?: number) {

    const serviceUrl = `${this.serverUrl}/api/events/staff/${staffId}?eventDate=${date}&type=DAY`;
    return this.http.get(serviceUrl);
  }

  getAllUpcomingOnGivenDateForStaff(date, staffId?: number) {

    const serviceUrl = `${this.serverUrl}/api/events/staff/${staffId}?eventDate=${date}&type=UPCOMING_EVENTS`;
    return this.http.get(serviceUrl);
  }

  getUpcomingExamCourseDetailsForStaff(staffId, date) {

    const serviceUrl = `${this.serverUrl}/api/exam-course-details/staff/${staffId}?eventDate=${date}&type=UPCOMING_EVENTS`;
    return this.http.get(serviceUrl);
  }


  getAllEventsOnGivenMonthForStaff(staffId, month, year) {
    const serviceUrl = `${this.serverUrl}/api/events/staff/${staffId}?month=${month}&year=${year}&type=MONTH`;
    return this.http.get(serviceUrl);
  }
  getExamCourseDetailsOnAMonthForStaff(staffId, month, year) {
    const serviceUrl = `${this.serverUrl}/api/exam-course-details/staff/${staffId}?month=${month}&year=${year}&type=MONTH`;
    return this.http.get(serviceUrl);
  }

  getCourseContentsByCourse(courseId) {
    const serviceUrl = `${this.serverUrl}/api/course-content/courses/${courseId}`;
    return this.http.get(serviceUrl);
  }

  linkCourseContentsToEvent(eventId, body) {
    const serviceUrl = `${this.serverUrl}/api/event-content/events/${eventId}`;
    return this.http.post(serviceUrl, body);
  }

  unlinkCourseContentsToEvent(eventId) {
    const serviceUrl = `${this.serverUrl}/api/event-content/events/${eventId}`;
    return this.http.delete(serviceUrl);
  }
}
