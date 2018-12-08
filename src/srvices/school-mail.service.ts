import { environment } from './../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable()
export class ParentDiaryService {
  serverUrl = environment.API_URL;
  studentId = 1000;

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
      fromUserId: fromUserId ? fromUserId : this.studentId,
      toUserId: toUserId,
      messageThreadId: messageThreadId
    };
    const serviceUrl = `${this.serverUrl}/api/message-thread/reply-message`;
    return this.http.post(serviceUrl, messageBody);
  }

  getMessageThread(type:string) {
    const serviceUrl = `${this.serverUrl}/api/message-thread/user/${this.studentId}/${type}?type=MEETING_REQUEST&read=true&approved=true`;
    return this.http.get(serviceUrl);
  }

  getInboxCount(id?: number) {
    const serviceUrl = `${this.serverUrl}/api/message-thread/user/${id? id : this.studentId}/inbox/count`;
    return this.http.get(serviceUrl);
  }


}
