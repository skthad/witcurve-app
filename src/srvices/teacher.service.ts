import { environment } from './../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

/*
  Generated class for the SrvicesTeacherProvider provider.

  See https://angular.io/guide/dependency-injection for more info on providers
  and Angular DI.
*/
@Injectable()
export class TeacherService {

    serverUrl = environment.API_URL;
    teacherId = 1;
    termId = 2;

  constructor(private http: HttpClient) {
    console.log('Hello TeacherService Provider');
  }
  
  getClassTeacherByTeacherId() {
    const serviceUrl = `${this.serverUrl}/api/course-teacher/teacher/${this.teacherId}`;
    return this.http.get(serviceUrl);
  }

  getScdByTeacherAndTermId() {
    const serviceUrl = `${this.serverUrl}/api/slot-course-details/teacher/${this.teacherId}?termId=${this.termId}`;
    return this.http.get(serviceUrl);
  }
}
