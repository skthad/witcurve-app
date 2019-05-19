import { environment } from './../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import * as moment from "moment";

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
    const serviceUrl = `${this.serverUrl}/api/events/students/${id}?eventDate=${date}&type=DAY`;
    return this.http.get(serviceUrl);
  }

  getAllUpcomingOnGivenDateForStudent(date, studentId?: number) {
    let id = studentId ? studentId : this.studentId;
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

  getPopulatedHoliday(datas) {
    let length = datas.length;
    for (let i = 0; i< length; i++) {
      let data = datas[i];
      if (data.type === 'HOLIDAY') {
        let date = data.date;
        let endDate  = data.endDate;
        if (date != endDate) {
          let startDate = moment(date).add(1, 'd');
          let someEndDate = moment(endDate);
          for (let p = startDate; p <= someEndDate; p = p.add(1, 'd')) {
            let someDatas = Object.assign({}, data);
            someDatas.date =  moment(p).format('YYYY-MM-DD');
            datas.push(someDatas);
          }
        }
      }
    }
    return datas;
  }
}
