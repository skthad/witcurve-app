import { environment } from './../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable()
export class ParentDiaryService {
  serverUrl = environment.API_URL;
  studentId = 1000;

  constructor(private http: HttpClient) {
  }

  getDiaryData(eventDate?: string) {
    const startDate = eventDate || "19/09/2018";
    const serviceUrl = `${this.serverUrl}/api/event/student/${this.studentId}?eventDate=${startDate}&type=DIARY`;
    return this.http.get(serviceUrl);
  }
}
