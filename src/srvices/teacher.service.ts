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
    termId = 1;
    date =  moment().format("DD/MM/YYYY");
    date2 = moment().format("YYYY-MM-DD");

  constructor(private http: HttpClient,  public tGlobal: TGlobalProvider) {
    console.log('Hello TeacherService Provider');
    this.teacherId = this.tGlobal.teacherId;
    // this.teacherId = 4;
    this.teacherUserId = this.tGlobal.teacherUserId;
    console.log(`teacher id is set to ${this.teacherId}`);
  }

  //staff details by id
  getStaffDetails(id) {
    const serviceUrl = `${this.serverUrl}/api/staff/${id}`;
    return this.http.get(serviceUrl);
  }

  getStudentDetails(id) {
    const serviceUrl = `${this.serverUrl}/api/student/${id}`
    return this.http.get(serviceUrl);
  }
  
  getClassTeacherByTeacherId() {
    const serviceUrl = `${this.serverUrl}/api/course-teacher/teacher/${this.teacherId}`;
    return this.http.get(serviceUrl);
  }

  getScdByTeacherAndTermId() {
    const serviceUrl = `${this.serverUrl}/api/slot-course-details/teacher/${this.teacherId}?termId=${this.termId}`;
    return this.http.get<any[]>(serviceUrl);
  }

  // get a list of all the courses by a teacher in a given term
  getCourseTeacherByTeacherId() {
    const serviceUrl = `${this.serverUrl}/api/course-teacher/teacher/${this.teacherId}?termId=${this.termId}`;
    return this.http.get<any[]>(serviceUrl);
  }
  //Please do not use this function in final build (figure out teacher auth)
  authenticateWithoutOTP() {
    const serviceUrl = `${this.serverUrl}/api/authenticate`;
    return this.http.post(serviceUrl, {
      "username":"staff",
      "password":"witcurve"
    });
  }

// get student list by class id
  getStudentsByStandardId(id) {
    const serviceUrl = `${this.serverUrl}/api/student-standard/standard/${id}`;
    return this.http.get<any[]>(serviceUrl);
  }

  dailyUpdateService(dairyNote) {
    console.log(dairyNote);
    const url = `${this.serverUrl}/api/event`;
    return this.http.post( url, [dairyNote]);
  } 

  //check teacher posted events for date
  getAllEventsOnGivenDateForStaff() {
    // {{baseUrl}}/api/event/staff/1?eventDate=28/10/2018&type=DAY&termId=1
    console.log(`%c checking for date - ${this.date2}`, 'color: blue');
    const serviceUrl = `${this.serverUrl}/api/event/staff/${this.teacherId}?eventDate=${this.date2}&type=DAY&termId=${this.termId}`;
    return this.http.get<any[]>(serviceUrl);
  }

  //create Attendance
  createAttendance(attendance) {
    const serviceUrl = `${this.serverUrl}/api/event`;
    return this.http.post(serviceUrl, attendance);
  }

  //get attendance
  getAttendanceForAStandardOnADate(standardId) {
    const serviceUrl = `${this.serverUrl}/api/event/attendance?date=${this.date2}&standardId=${standardId}`;
    return this.http.get<any[]>(serviceUrl);
  }

  // mailbox services
  inboxUnreadMessageCount() {
    const serviceUrl = `${this.serverUrl}/api/message-thread/user/${this.teacherUserId}/inbox/count`;
    return this.http.get<any[]>(serviceUrl);
  }

  getPersonalMessageThreads() {
    const serviceUrl = `${this.serverUrl}/api/message-thread/user/${this.teacherUserId}/inbox?type=PERSONAL`;
    return this.http.get<any[]>(serviceUrl);
  }

  getSubjectNoteMessageThreads() {
    const serviceUrl = `${this.serverUrl}/api/message-thread/user/${this.teacherUserId}/inbox?type=SUBJECT_NOTE`;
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
    return this.http.patch(serviceUrl , {});
    // api/message-thread/read/message/71
  }

  replyMessage(messageBody) {
    const serviceUrl = `${this.serverUrl}/api/message-thread/reply-message`;
    return this.http.post(serviceUrl, messageBody);
  }

  // getCourseTeacherByTeacherId() {
  //   const serviceUrl = `${this.serverUrl}/api/course-teacher/teacher/${this.teacherId}?termId=${this.termId}`;
  //   return this.http.get<any[]>(serviceUrl);
  // }
}
