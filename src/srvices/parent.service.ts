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

  getStudentBySchoolAndAdmissionId(admissionId) {
    const serviceUrl = `${this.serverUrl}/api/students/school/${this.school}?admissionId=${admissionId}`;
    return this.http.get(serviceUrl);
  }
}
