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

  getStudentBySchoolAndAdmissionId(admissionId, admissionType, admissionIdType) {
    const serviceUrl = `${this.serverUrl}/api/${admissionType}/school/${this.school}?${admissionIdType}=${admissionId}`;
    return this.http.get(serviceUrl);
  }
}
