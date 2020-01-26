import { environment } from './../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import {ResponseContentType} from "@angular/http";

@Injectable()
export class MarksService {
  serverUrl = environment.API_URL;

  constructor(private http: HttpClient) {
  }



  getAllTestMarksForAStudentInCourse(studentId, courseId, startDate, endDate) {
    const serviceUrl = `${this.serverUrl}/api/student-marks/students/${studentId}/courses/${courseId}?type=TEST&startDate=${startDate}&endDate=${endDate}`;
    return this.http.get(serviceUrl);
  }

  getStudentMarksByStudentIdAndCourseId(studentId, courseId, startDate, endDate) {
    const serviceUrl = `${this.serverUrl}/api/student-marks/students/${studentId}/courses/${courseId}?startDate=${startDate}&endDate=${endDate}`;
    return this.http.get(serviceUrl);
  }

  getAllGradesByStudentIdAndCourseId(studentId, courseId, startDate, endDate) {
    const serviceUrl = `${this.serverUrl}/api/course-grade/students/${studentId}/courses/${courseId}?startDate=${startDate}&endDate=${endDate}`;
    return this.http.get(serviceUrl);
  }

  getAllAssignmentMarksForAStudentInCourse(studentId, courseId, startDate, endDate) {
    const serviceUrl = `${this.serverUrl}/api/student-marks/students/${studentId}/courses/${courseId}?type=ASSIGNMENT&startDate=${startDate}&endDate=${endDate}`;
    return this.http.get(serviceUrl);
  }

  getAllExamMarksForAStudentInCourse(studentId, courseId, startDate, endDate) {
    const serviceUrl = `${this.serverUrl}/api/student-marks/students/${studentId}/courses/${courseId}?type=EXAM&startDate=${startDate}&endDate=${endDate}`;
    return this.http.get(serviceUrl);
  }

  getAllPublishedExamMarksForAStudentInCourse(studentId, courseId, startDate, endDate, publishedOnly, type) {
    const serviceUrl = `${this.serverUrl}/api/student-marks/students/${studentId}/courses/${courseId}`;
    return this.http.get(serviceUrl, {params : {type, startDate, endDate, publishedOnly }});
  }

  getTestMarksForAllStudentsInaGradeAndCourse(grade, courseId, startDate, endDate) {
    const serviceUrl = `${this.serverUrl}/api/student-marks/grades/${grade}/courses/${courseId}?type=TEST&startDate=${startDate}&endDate=${endDate}`;
    return this.http.get(serviceUrl);
  }

  getAssignmentMarksForAllStudentsInaGradeAndCourse(grade, courseId, startDate, endDate) {
    const serviceUrl = `${this.serverUrl}/api/student-marks/grades/${grade}/courses/${courseId}?type=ASSIGNMENT&startDate=${startDate}&endDate=${endDate}`;
    return this.http.get(serviceUrl);
  }

  getExamMarksForAllStudentsInaGradeAndCourse(grade, courseId, startDate, endDate) {
    const serviceUrl = `${this.serverUrl}/api/student-marks/grades/${grade}/courses/${courseId}?type=EXAM&startDate=${startDate}&endDate=${endDate}`;
    return this.http.get(serviceUrl);
  }

  getTestMarksForAllStudentsInaStandardAndCourse(standardId, courseId, startDate, endDate) {
    const serviceUrl = `${this.serverUrl}/api/student-marks/standards/${standardId}/courses/${courseId}?type=TEST&startDate=${startDate}&endDate=${endDate}`;
    return this.http.get(serviceUrl);
  }

  getAssignmentMarksForAllStudentsInaStandardAndCourse(standardId, courseId, startDate, endDate) {
    const serviceUrl = `${this.serverUrl}/api/student-marks/standards/${standardId}/courses/${courseId}?type=ASSIGNMENT&startDate=${startDate}&endDate=${endDate}`;
    return this.http.get(serviceUrl);
  }
  getStudentReportsByStudentId(studentId) {
    const serviceUrl = `${this.serverUrl}/api/student-report/student/${studentId}`;
    return this.http.get(serviceUrl);
  }

  downloadAttachmentById(attachmentId) {
    const serviceUrl = `${this.serverUrl}/api/attachments/${attachmentId}/download`;
    return this.http.get( serviceUrl,  {responseType: 'arraybuffer'});
  }

  getAnalyticsMarks(studentId) {
    const serviceUrl = `${this.serverUrl}/api/analytics/student/${studentId}`;
    return this.http.get(serviceUrl);
  }

}
