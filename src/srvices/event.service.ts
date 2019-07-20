import { environment } from './../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import {DataService} from "./data.service";
import {Platform} from "ionic-angular";

@Injectable()
export class EventService {
  serverUrl = environment.API_URL;
  userId = 1;
  staffId = 4;

  constructor(private http: HttpClient,
              private ds: DataService,
              private platform: Platform,
  ) {
  }

  getAllEventsOnGivenDateForStudent(date, studentId) {
    let id = studentId;
    const serviceUrl = `${this.serverUrl}/api/events/students/${id}?eventDate=${date}&type=DAY`;
    return this.http.get(serviceUrl);
  }

  getAllUpcomingOnGivenDateForStudent(date, studentId) {
    let id = studentId;
    const serviceUrl = `${this.serverUrl}/api/events/students/${id}?eventDate=${date}&type=UPCOMING_EVENTS`;
    return this.http.get(serviceUrl);
  }

  getAttendamceForStudent(fromDate, toDate, studentId) {
    const serviceUrl = `${this.serverUrl}/api/events/attendance?fromDate=${fromDate}&toDate=${toDate}&studentId=${studentId}`;
    return this.http.get(serviceUrl);
  }

  getAllEventsOnGivenMonthForStudent(studentId, month, year) {
    const serviceUrl = `${this.serverUrl}/api/events/students/${studentId}?month=${month}&year=${year}&type=MONTH`;
    return this.http.get(serviceUrl);
  }

  getExamBySchoolInfoAndGrade(schoolInfoId, grade, startDate, endDate) {
    const serviceUrl = `${this.serverUrl}/api/exams/school-info/${schoolInfoId}/grades/${grade}?startDate=${startDate}&endDate=${endDate}`;
    return this.http.get(serviceUrl);
  }

  getExamCourseDetailsOnDayForStudent(studentId, eventDate) {
    const serviceUrl = `${this.serverUrl}/api/exam-course-details/students/${studentId}?eventDate=${eventDate}&type=DAY`;
    return this.http.get(serviceUrl);
  }

  getExamCourseDetailsOnAMonthForStudent(studentId, month, year) {
    const serviceUrl = `${this.serverUrl}/api/exam-course-details/students/${studentId}?month=${month}&year=${year}&type=MONTH`;
    return this.http.get(serviceUrl);
  }

  getUpcomingExamCourseDetailsForStudent(studentId, eventDate) {
    const serviceUrl = `${this.serverUrl}/api/exam-course-details/students/${studentId}?eventDate=${eventDate}&type=UPCOMING_EVENTS`;
    return this.http.get(serviceUrl);
  }


  postToken(userId) {
    let type = '';
    if (this.platform.is('android')) {
      type = 'ANDROID';
    } else if (this.platform.is('ios')) {
      type = 'IOS';
    }
    let body = {
      type: type,
      userId: userId,
      deviceToken: this.ds.getPushToken()
    };
    const serviceUrl = `${this.serverUrl}/api/user-mobile-end-points`;
    return this.http.post(serviceUrl, body);
  }

  deleteToken(userId) {
    const serviceUrl = `${this.serverUrl}/api/user-mobile-end-points/user/${userId}?deviceToken=${this.ds.getPushToken()}`;
    return this.http.delete(serviceUrl);
  }


}
