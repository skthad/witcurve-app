import {Injectable} from '@angular/core';
import {LocalStorageService} from 'ngx-webstorage';
import {Subject} from 'rxjs/Subject';
import {HttpClient} from "@angular/common/http";
import {environment} from "../environments/environment";

@Injectable()
export class DataService {
  serverUrl = environment.API_URL;
  addmisionId;
  private user;
  private studentsInfo = new Subject<any>();

  constructor(public localStorage: LocalStorageService, private http: HttpClient) {

  }

  setUser(user) {
    this.user = user;
    this.localStorage.store('user-info', user);
  }

  getUser() {
    if (!this.user) {
      this.user = this.localStorage.retrieve('user-info');
    }

    return this.user;
  }

  clearUser() {
    this.user = null;
    this.localStorage.clear('user-info');
  }

  setMobile(mobile) {
    this.localStorage.store('mobile-no', mobile);
  }

  getMobile() {
    return this.localStorage.retrieve('mobile-no');
  }

  clearMobileDetails() {
    if (this.getMobile()) {
      this.localStorage.clear('mobile-no');
    }
  }

  setCurrentStudent(studentInfo) {
    this.studentsInfo.next(studentInfo);
    this.localStorage.store('current-student', studentInfo);
  }

  getCurrentStudent() {
    return this.studentsInfo.asObservable();
  }

  setAdmissionId(admissionId) {
    this.addmisionId = admissionId;
  }

  getAdmissionId() {
    return this.addmisionId;
  }

  getOTPForParent(mobile) {
    let url = `${this.serverUrl}/api/generate-otp?contactNumber=${mobile}`;
    return this.http.post(url, {username: this.addmisionId});
  }

  logout() {
    this.studentsInfo = new Subject<any>();
    this.clearUser()
    this.clearMobileDetails();
  }
}
