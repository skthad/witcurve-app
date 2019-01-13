import { environment } from './../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable()
export class EventService {
  serverUrl = environment.API_URL;
  studentId = 1001;
  userId = 1;
  staffId = 4;

  constructor(private http: HttpClient) {
  }

  getAllEventsOnGivenDateForStudent(date, studentId?: number) {
    let id = studentId ? studentId : this.studentId;
    const serviceUrl = `${this.serverUrl}/api/event/student/${id}?eventDate=${date}&type=DAY`;
    return this.http.get(serviceUrl);
  }

  getAllUpcomingOnGivenDateForStudent(date, studentId?: number) {
    let id = studentId ? studentId : this.studentId;
    const serviceUrl = `${this.serverUrl}/api/event/student/${id}?eventDate=${date}&type=UPCOMING_EVENTS`;
    return this.http.get(serviceUrl);
  }

  getAttendamceForStudent(fromDate, toDate, studentId) {
    const serviceUrl = `${this.serverUrl}/api/event/attendance?fromDate=${fromDate}&toDate=${toDate}&studentId=${studentId}`;
    return this.http.get(serviceUrl);
  }

}
