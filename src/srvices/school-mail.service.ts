import { environment } from './../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable()
export class SchoolMailService {
  serverUrl = environment.API_URL;
  studentId = 1000;
  userId = 1;
  toUserId = 13;

  constructor(private http: HttpClient) {
  }

  getMessageThreadById(id) {
    const serviceUrl = `${this.serverUrl}/api/message-thread/${id}`;
    return this.http.get(serviceUrl);
  }

  replyMessage(subject: string, body: string, toUserId: number, messageThreadId:number, fromUserId?: number) {
    let messageBody = {
      subject: subject,
      body: body,
      fromUserId: fromUserId ? fromUserId : this.userId,
      toUserId: toUserId,
      messageThreadId: messageThreadId
    };
    const serviceUrl = `${this.serverUrl}/api/message-thread/reply-message`;
    return this.http.post(serviceUrl, messageBody);
  }

  getMessageThread(boxType:string, type:string, userId?: number) {
    let id = userId ? userId : this.userId;
    const serviceUrl = `${this.serverUrl}/api/message-thread/user/${id}/${boxType}?type=${type}`;
    return this.http.get(serviceUrl);
  }

  getInboxCount(id?: number) {
    const serviceUrl = `${this.serverUrl}/api/message-thread/user/${id? id : this.userId}/inbox/count`;
    return this.http.get(serviceUrl);
  }

  createMessage(msgType: string,  subject: string, body: string, toUserId: number, fromUserId: number ) {
      let messageBody = {
        subject: subject,
        body: body,
        fromUserId: fromUserId ? fromUserId : this.userId,
        toUserId: toUserId ? toUserId : this.toUserId
      };

      let messageDTOs = [];
      messageDTOs.push(messageBody);
      let completeMessage = {
        messageType : msgType,
        fromUserId: fromUserId ? fromUserId : this.userId,
        toUserId: toUserId ? toUserId : this.toUserId,
        messageDTOs: messageDTOs
      };
    const serviceUrl = `${this.serverUrl}/api/message-thread`;
    return this.http.post(serviceUrl, completeMessage);
  }

  createMeetingRequest(messageBody) {
    const serviceUrl = `${this.serverUrl}/api/message-thread`;
    return this.http.post(serviceUrl, messageBody);
  }

  readMessageThread(msgId) {
    const serviceUrl = `${this.serverUrl}/api/message-thread/read/message/${msgId}`;
    return this.http.patch(serviceUrl, null);
  }


  getLeaveApplicationsForStudent(studentId, fromDate, toDate) {
    const serviceUrl = `${this.serverUrl}/api/leave-application?studentId=${studentId}&fromDate=${fromDate}&toDate=${toDate}`;
    return this.http.get(serviceUrl);
  }

  getLeaveCount(fromDate, toDate, schoolInfoId) {
    let isSaturdayWorking= false; //todo
    const serviceUrl = `${this.serverUrl}/api/leave-application/leave-count/?fromDate=${fromDate}&toDate=${toDate}&schoolInfoId=${schoolInfoId}&isSaturdayWorking=${isSaturdayWorking}`;
    return this.http.get(serviceUrl);
  }

  createLeaveApplication(reason: string, type: string, schoolInfoId: number, studentId: number, guardianId: number, fromDate, toDate, description) {
    let leaveBody = {
      reason: reason,
      type: type,
      schoolInfoId: schoolInfoId,
      appliedStudentId: studentId,
      appliedGuardianId: guardianId,
      fromLeaveDate: fromDate,
      toLeaveDate: toDate,
      description: description
    };
    const serviceUrl = `${this.serverUrl}/api/leave-application`;
    return this.http.post(serviceUrl, leaveBody);
  }

  getGuardiansByStudentId(studentId) {
    const serviceUrl = `${this.serverUrl}/api/guardians/students/${studentId}`;
    return this.http.get(serviceUrl);
  }

  getUserContext() {
    const serviceUrl = `${this.serverUrl}/api/user-context`;
    return this.http.get(serviceUrl);
  }

  getMobileDataFormattedByInstituteId(instituteId) {
    const serviceUrl = `${this.serverUrl}/api/mobile-meta-data/institute/${instituteId}`;
    return this.http.get(serviceUrl);
  }

}
