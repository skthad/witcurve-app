import {Injectable} from '@angular/core';
import {LocalStorageService} from 'ngx-webstorage';
import {Subject} from 'rxjs/Subject';
import {HttpClient} from "@angular/common/http";
import {environment} from "../environments/environment";
import {ToastController} from "ionic-angular";
import {Storage} from "@ionic/storage";
import {LZStringService} from "ng-lz-string";
import * as util from 'util'
import {CommonService} from "./common.service"; // has no default export

@Injectable()
export class DataService {
  serverUrl = environment.API_URL;
  addmisionId;
  private user;
  private userObject= new Subject<any>();
  private loginError = new Subject<any>();
  private studentsInfo = new Subject<any>();
  private loggedUsers = new Subject<any>();
  private monthsData = new Subject<any>();
  private monthsExamData = new Subject<any>();
  private switchUserArray;

  constructor(public localStorage: LocalStorageService,
              private storage: Storage,
              private lz: LZStringService,
              private commmonService: CommonService,
              private http: HttpClient, public toastCtrl: ToastController) {

  }

  setUser(user) {
    this.user = user;
    this.localStorage.store('user-info', user);
    this.userObject.next(user);
  }

  setLoggingUser(user) {
    this.localStorage.store('user-part-info', user);
  }

  getLoggingUser() {
    return this.localStorage.retrieve('user-part-info');
  }

  setUserDetails(data) {
    let user = this.getLoggingUser();
    let studentStandardDTO = data['studentStandardDTO'];
    let standard = studentStandardDTO['standard'];
    let student = studentStandardDTO['student'];
    this.addmisionId = student.admissionId;
    let alternateMobileNumbers = student.alternateMobileNumbers;
    let dateOfBirth = student.dateOfBirth;
    let firstName = student.firstName;
    let lastName = student.lastName;
    let middleName = student.middleName;
    let loginType = 'Parent';
    let gender = student.gender;
    let studentId = student.id;
    let userId = student.userId;
    let userName = student.userName;
    let standardId = standard['id'];
    let grade = standard['grade'];
    let section = standard['section'];
    let classTeacherId = standard['classTeacherId'];
    let term = data['currentTerm'];
    let termId = term['id'];
    let termStartDate = data['currentTermStartDate'];
    let session = data['currentAcademicSession'];
    let termEndDate = data['currentTermEndDate'];
    let sessionId = session['id'];
    let schoolInfo = session['schoolInfo'];
    let schoolInfoId = schoolInfo['id'];
    let school = schoolInfo['school'];
    let schoolId = school['id'];
    let institute = school['institute'];
    let instituteId = institute['id'];
    let subscriptionModel = institute['subscriptionModel'];
    let holidayList = this.commmonService.getPopulatedHoliday(data['holidayList']);
    let studentCourses = data['studentCourses'];
    let sessionStartDate = data['currentSessionStartDate'];
    let unreadCount = data['unreadCount'];
    // this.addmisionId = (data['currentUser']['login']).toString().split((environment.schoolInfoId + '-'))[1];
    let email = data['currentUser']['email'];
    let hasPassword = data['currentUser']['hasPassword'];
    let mobileNumbers = data['studentStandardDTO']['student']['registeredMobileNumber'];
    let subscriptionEndDate = student['subscriptionEndDate'];
    let mainSchoolInfoUserId;
    if ( data['instituteMap'] && data['instituteMap'][instituteId] && data['instituteMap'][instituteId]['schoolMap'] && data['instituteMap'][instituteId]['schoolMap'][schoolId] && data['instituteMap'][instituteId]['schoolMap'][schoolId]['schoolInfos'] && data['instituteMap'][instituteId]['schoolMap'][schoolId]['schoolInfos'][0] && data['instituteMap'][instituteId]['schoolMap'][schoolId]['schoolInfos'][0]['mainSchoolInfoUserId']) {
      mainSchoolInfoUserId = data['instituteMap'][instituteId]['schoolMap'][schoolId]['schoolInfos'][0]['mainSchoolInfoUserId'];
    }

    let rollNo = data['rollNo'];
    user.standardId = standardId;
    user.rollNo = rollNo;
    user.grade = grade;
    user.section = section;
    user.classTeacherId = classTeacherId;
    user.termId = termId;
    user.termStartDate = termStartDate;
    user.termEndDate = termEndDate;
    user.sessionId = sessionId;
    user.schoolInfoId = schoolInfoId;
    user.schoolId = schoolId;
    user.holidayList = holidayList;
    user.sessionStartDate = sessionStartDate;
    user.studentCourses = studentCourses;
    user.admissionId = this.addmisionId;
    user.alternateMobileNumbers = alternateMobileNumbers;
    user.dateOfBirth = dateOfBirth;
    user.firstName = firstName;
    user.middleName = middleName;
    user.lastName = lastName;
    user.gender = gender;
    user.loginType = loginType;
    user.mobileNumbers = mobileNumbers;
    user.studentId = studentId;
    user.userId = userId;
    user.userName = userName;
    user.email=  email;
    user.student = student;
    user.hasPassword = hasPassword;
    user.mobileNumbers = mobileNumbers;
    user.institute = institute;
    user.instituteId = instituteId;
    user.subscriptionModel = subscriptionModel;
    user.subscriptionEndDate = subscriptionEndDate;
    user.mainSchoolInfoUserId = mainSchoolInfoUserId;
    user.unreadCount = unreadCount;
    this.setUser(user);
    this.setLoggingUser(user);
    this.saveUserDetailsForswitching();
  }

  private saveUserDetailsForswitching() {
    this.storage.get('my_token').then((val) => {

      let user = this.user;
      user.token = val;
      this.switchUserArray = this.getSavedUsersForSwitching();
      this.switchUserArray.push(user);
      this.setUserDetailsForSwitch(this.switchUserArray);
    });
  }

  setUserDetailsForSwitch(userArray) {
    let map = new Map();
    let arrays = [];
    for (let user of userArray) {
      if (map.has(user.admissionId)) {
        continue;
      } else {
        map.set(user.admissionId, user);
        arrays.push(user);
      }
    }
    this.localStorage.store('users-for-switch', this.lz.compress(JSON.stringify(arrays)));
    this.loggedUsers.next(arrays);
  }

  clearSwitchUserDetails() {
    if (this.getSavedUsersForSwitching()) {
      this.localStorage.clear('users-for-switch');
    }
  }

  getSavedUsersAtMainComponent()  {
    return this.loggedUsers.asObservable();
  }

  switchUser(user) {
    user.token = null;
    this.addmisionId = user.admissionId;
    this.setUser(user);
    this.setLoggingUser(user);
  }

  getSavedUsersForSwitching() {
    if (this.localStorage.retrieve('users-for-switch')) {
      return JSON.parse(this.lz.decompress(this.localStorage.retrieve('users-for-switch')));
    }
    return [];
  }

  setUserDetailsForTeacher(data) {
    let user = this.getLoggingUser();
    let term = data['currentTerm'];
    let termId = term['id'];
    let termStartDate = data['currentTermStartDate'];
    let session = data['currentAcademicSession'];
    let sessionStartDate = data['currentSessionStartDate'];
    let termEndDate = data['currentTermEndDate'];
    let admissionId = (data['currentUser']['login']).toString().split(environment.schoolInfoId + '-')[1];
    let sessionId = session['id'];
    let schoolInfo = session['schoolInfo'];
    let schoolInfoId = schoolInfo['id'];
    let school = schoolInfo['school'];
    let schoolId = school['id'];
    let institute = school['institute'];
    let instituteId = institute['id'];
    let teacherForClasses = data['staffStandards'];
    let standardCourseMap = data['standardCourseMap'];
    let holidayList = this.commmonService.getPopulatedHoliday(data['holidayList']);
    let unreadCount = data['unreadCount'];
    let hasPassword = data['currentUser']['hasPassword'];
    let primaryPhone = data['currentUser']['staffDTO']['primaryPhone'];
    let secondaryPhone = data['currentUser']['staffDTO']['secondaryPhone'];
    let mainSchoolInfoUserId;
    if ( data['instituteMap'] && data['instituteMap'][instituteId] && data['instituteMap'][instituteId]['schoolMap'] && data['instituteMap'][instituteId]['schoolMap'][schoolId] && data['instituteMap'][instituteId]['schoolMap'][schoolId]['schoolInfos'] && data['instituteMap'][instituteId]['schoolMap'][schoolId]['schoolInfos'][0] && data['instituteMap'][instituteId]['schoolMap'][schoolId]['schoolInfos'][0]['mainSchoolInfoUserId']) {
      mainSchoolInfoUserId = data['instituteMap'][instituteId]['schoolMap'][schoolId]['schoolInfos'][0]['mainSchoolInfoUserId'];
    }
    user.termId = termId;
    user.termStartDate = termStartDate;
    user.termEndDate = termEndDate;
    user.sessionId = sessionId;
    user.teacherForClasses = teacherForClasses;
    user.standardCourseMap = standardCourseMap;
    user.holidayList = holidayList;
    user.schoolInfoId = schoolInfoId;
    user.hasPassword = hasPassword;
    user.primaryPhone = primaryPhone;
    user.secondaryPhone = secondaryPhone;
    user.schoolId = schoolId;
    user.instituteId = instituteId;
    user.mainSchoolInfoUserId = mainSchoolInfoUserId;
    user.admissionId = admissionId;
    user.unreadCount = unreadCount;
    user.sessionStartDate = sessionStartDate;

    this.setUser(user);
    this.setLoggingUser(user)
  }

  setSlotCourseDetails(data) {
    this.localStorage.store('slot-course-details', data)
  }

  getSlotCourseDetails() {
    return this.localStorage.retrieve('slot-course-details');
  }

  clearSlotCourseDetails() {
    this.localStorage.clear('slot-course-details');
  }

  setLocalNotificationId(id) {
    this.localStorage.store('local-notification-id', id);
  }

  getLocalNotificationId() {
    return (this.localStorage.retrieve('local-notification-id') ? this.localStorage.retrieve('local-notification-id') : 0);
  }

  getUser() {
    if (!this.user) {
      this.user = this.localStorage.retrieve('user-info');
    }

    return this.user;
  }

  getUserObject() {
    return this.userObject.asObservable();
  }

  setLLoginError(error) {
    console.log(error);
    this.loginError.next(error);
  }

  getLoginError() {
    return this.loginError.asObservable();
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

  setPushToken(pushToken) {
    this.localStorage.store('push-token', pushToken);
  }

  getPushToken() {
    return this.localStorage.retrieve('push-token');
  }

  setTermsPolicies(agreed) {
    this.localStorage.store('terms-policies', agreed);
  }

  getTermsPolicies() {
    return this.localStorage.retrieve('terms-policies');
  }

  clearMobileDetails() {
    if (this.getMobile()) {
      this.localStorage.clear('mobile-no');
    }
  }

  setInTeacherPasswordPage(inTeacherPasswordPage) {
    this.localStorage.store('in-teacher-password', inTeacherPasswordPage);
  }

  getInTeacherPasswordPage() {
    return this.localStorage.retrieve('in-teacher-password');
  }

  setLoginType(loginType) {
    this.localStorage.store('login-type', loginType);
  }

  getLoginType() {
    return this.localStorage.retrieve('login-type');
  }

  setTeachersForParentMail(data) {
    this.localStorage.store('teacher-mail', data);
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

  getOTPForParent(mobile, changePassword, userName) {
    let url = `${this.serverUrl}/api/generate-otp?contactNumber=${mobile}`;
    if (changePassword) {
      url += '&changePassword=true'
    }
    return this.http.post(url, {username: userName});
  }

  validateOTPForParent(otp) {
    let url = `${this.serverUrl}/api/authenticate?otp=true`;
    return this.http.post(url, {username: environment.schoolInfoId + '-' + this.addmisionId, password: otp, rememberMe: true});
  }



  validateWithPassword(password) {
    let url = `${this.serverUrl}/api/authenticate`;
    return this.http.post(url, {username: environment.schoolInfoId + '-' + this.addmisionId, password: password, rememberMe: true});
  }

  logout() {
    this.studentsInfo = new Subject<any>();
    this.clearUser();
    this.clearMobileDetails();
    this.clearSlotCourseDetails();
    this.clearSwitchUserDetails();
  }



  presentToast(message) {
    let toast = this.toastCtrl.create({
      message: message,
      duration: 3000,
      position: 'top'
    });

    toast.onDidDismiss(() => {
      console.log('Dismissed toast');
    });

    toast.present();
  }

  setMonthsData(data) {
    this.monthsData.next(data);
  }

  getMonthsDataAsObservable() {
    return this.monthsData.asObservable();
  }

  setMonthsExamData(data) {
    this.monthsExamData.next(data);

  }
  getMonthsExamData() {
    return this.monthsExamData.asObservable();
  }


}
