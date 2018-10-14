import { environment } from './../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable()
export class ParentDiaryService {
  serverUrl = environment.API_URL;
  studentId = 25;

  constructor(private http: HttpClient) {
  }

  getDiaryData(eventDate?: string) {
    const startDate = eventDate || "11/10/2018";
    const serviceUrl = `${this.serverUrl}/api/event/student/${this.studentId}?eventDate=${startDate}&type=DIARY`;
    return this.http.get(serviceUrl);
  }
}
