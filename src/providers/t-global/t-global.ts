import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

/*
  Generated class for the TGlobalProvider provider.

  See https://angular.io/guide/dependency-injection for more info on providers
  and Angular DI.
*/
@Injectable()
export class TGlobalProvider {

  public teacherDataPrimary: any;
  public teacherId: any;
  public teacherUserId: any;
  
  constructor(public http: HttpClient) {
    console.log('Hello TGlobalProvider Provider');
  }

}
