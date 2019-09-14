import { environment } from './../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable()
export class NoticeService {
  serverUrl = environment.API_URL;
  studentId = 1;
  userId = 1;
  staffId = 4;

  constructor(private http: HttpClient) {
  }

  editNoticeByStaff(notice, schoolInfoId) {
    let eventArray = [];
    eventArray.push(notice);
    const serviceUrl = `${this.serverUrl}/api/events`;
    return this.http.put(serviceUrl, eventArray, {params : {schoolInfoId}});
  }

  deleteNoticeByStaff(id) {
    const serviceUrl = `${this.serverUrl}/api/events/${id}`;
    return this.http.delete(serviceUrl);
  }


  createNoticeByStaff(name: string, description: string, signature: string, type: string, date, eventStartTime, eventEndtime, studentId,
               standardId, grade, schoolInfoId) {
    /**
     *
     * type = STAFF_NOTICE for staff notice
     * type = NOTICE for general notice
     */
    let event = {
      name: name,
      description: description,
      signature: signature,
      type: type,
      date: date,
      eventStartTime: eventStartTime,
      eventEndtime: eventEndtime,
      studentId: studentId,
      standardId: standardId,
      grade: grade,
      schoolInfoId: schoolInfoId

    };
    let eventArray = [];
    eventArray.push(event);
    const serviceUrl = `${this.serverUrl}/api/events`;
    return this.http.post(serviceUrl, eventArray, {params : {schoolInfoId}});
  }

  getStaffNotices(staffId: number, startDate, endDate ) {
    let id = staffId ? staffId : this.staffId;
    //give term start date and todays date as end date
    const serviceUrl = `${this.serverUrl}/api/events/notices?staffId=${id}&startDate=${startDate}&endDate=${endDate}`;
    return this.http.get(serviceUrl);
  }

  getNotices(userId: number, schoolInfoId,  startDate, endDate) {
    const serviceUrl = `${this.serverUrl}/api/events/notices?userId=${userId}&schoolInfoId=${schoolInfoId}&startDate=${startDate}&endDate=${endDate}`;
    return this.http.get(serviceUrl);
  }


  getCourseContentByEvent(eventId) {
    const serviceUrl = `${this.serverUrl}/api/course-content/events/${eventId}`;
    return this.http.get(serviceUrl);
  }

  getCourseContentsByEcdId(ecdId) {
    const serviceUrl = `${this.serverUrl}/api/course-content/ecd/${ecdId}`;
    return this.http.get(serviceUrl);
  }

  getPaymentDetails(studentId, subscriptionPackage, mobileNumber) {
    const serviceUrl = `${this.serverUrl}/api/payment/paytm/create-order`;
    if (!mobileNumber) {
      return this.http.post(serviceUrl, null, {params: {studentId, subscriptionPackage}});
    }
    return this.http.post(serviceUrl, null, {params : {studentId, subscriptionPackage, mobileNumber}});
  }


  verifyPayment(orderId, updateSubscription) {
    const serviceUrl = `${this.serverUrl}/api/payment/paytm/verify-order-status`;
    return this.http.post(serviceUrl, null, {params : {orderId, updateSubscription}});
  }

}
