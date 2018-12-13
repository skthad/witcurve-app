import { environment } from './../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable()
export class NoticeService {
  serverUrl = environment.API_URL;
  studentId = 1;
  userId = 1;
  staffId = 4;

  constructor(private http: HttpClient) {
  }


  createNotice(name: string, description: string, type: string, date, eventStartTime, eventEndtime, studentId,
               standardId, grade, academicSessionId) {
    /**
     *
     * type = STAFF_NOTICE for staff notice
     * type = NOTICE for general notice
     */
    let id = studentId ? studentId : this.studentId;
    let event = {
      name: name,
      description: description,
      type: type,
      date: date,
      eventStartTime: eventStartTime,
      eventEndtime: eventEndtime,
      studentId: id,
      standardId: standardId,
      grade: grade,
      academicSessionId: academicSessionId
    };
    let eventArray = [];
    eventArray.push(event);
    const serviceUrl = `${this.serverUrl}/api/event`;
    return this.http.post(serviceUrl, eventArray);
  }

  getStaffNotices(term : number, staffId?: number) {
    let id = staffId ? staffId : this.staffId;
    const serviceUrl = `${this.serverUrl}/api/event/term/${term}?staffId=${id}`;
    return this.http.get(serviceUrl);
  }

  getStudentNotices(term : number, studentId?: number) {
    let id = studentId ? studentId : this.studentId;
    const serviceUrl = `${this.serverUrl}/api/event/term/${term}?studentId=${id}`;
    return this.http.get(serviceUrl);
  }

}
