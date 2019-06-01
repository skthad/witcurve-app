import { environment } from './../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable()
export class ParentService {
  serverUrl = environment.API_URL;
  school = environment.schoolId;
  userId = 1;
  staffId = 4;

  constructor(private http: HttpClient) {
  }

  getUserByUsername(admissionId, admissionType) {
    const serviceUrl = `${this.serverUrl}/api/${admissionType}/username/${environment.schoolInfoId}-${admissionId}`;
    return this.http.get(serviceUrl);
  }

  updateStudent(body) {
    const serviceUrl = `${this.serverUrl}/api/students`;
    return this.http.put(serviceUrl, body);
  }

  getStudent(studentId) {
    const serviceUrl = `${this.serverUrl}/api/students/${studentId}`;
    return this.http.get(serviceUrl);
  }


  getStudentStandardByStudentId(studentId?: number  ) {
    let id = studentId ? studentId : this.userId;
    const serviceUrl = `${this.serverUrl}/api/student-standard/students/${id}`;
    return this.http.get(serviceUrl);
  }

  getCourseTeacherByStandard(standardId) {
    let id = standardId;
    const serviceUrl = `${this.serverUrl}/api/course-teacher/standards/${id}`;
    return this.http.get(serviceUrl);
  }

  changePassword(currentPassword, newPassword) {
    let passwordBody = {
      currentPassword: currentPassword,
      newPassword: newPassword
    };
    const serviceUrl = `${this.serverUrl}/api/account/change-password`;
    return this.http.post(serviceUrl, passwordBody);
  }

  changePasswordWithOtp(newPassword, otp) {
    let passwordBody = {
      newPassword: newPassword,
      otp: otp
    };
    const serviceUrl = `${this.serverUrl}/api/account/change-password?otpMethod=true`;
    return this.http.post(serviceUrl, passwordBody);
  }


  setPassword(newPassword) {
    let passwordBody = {
      newPassword: newPassword
    };
    const serviceUrl = `${this.serverUrl}/api/account/set-password`;
    return this.http.post(serviceUrl, passwordBody);
  }
}
