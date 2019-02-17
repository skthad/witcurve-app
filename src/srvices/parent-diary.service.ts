import { environment } from './../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable()
export class ParentDiaryService {
  serverUrl = environment.API_URL;

  constructor(private http: HttpClient) {
  }

  getDiaryData(studentId, eventDate?: string) {
    const startDate = eventDate || "2018-09-19";
    const serviceUrl = `${this.serverUrl}/api/events/students/${studentId}?eventDate=${startDate}&type=DAY`;
    return this.http.get(serviceUrl);
  }

  getDiaryDataForWeek(studentId, startDate) {
    const serviceUrl = `${this.serverUrl}/api/events/students/${studentId}?eventDate=${startDate}&type=DIARY`;
    return this.http.get(serviceUrl);
  }
}
