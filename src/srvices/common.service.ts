import {Injectable} from '@angular/core';
import {LocalStorageService} from 'ngx-webstorage';
import {Subject} from 'rxjs/Subject';
import {HttpClient} from "@angular/common/http";
import {environment} from "../environments/environment";
import {ToastController} from "ionic-angular";
import {Storage} from "@ionic/storage";
import {LZStringService} from "ng-lz-string";
import * as util from 'util' // has no default export
import { inspect } from 'util'
import {EventService} from "./event.service";
import * as moment from "moment";

@Injectable()
export class CommonService {

  constructor(
             ) {

  }

  checkPasswordRegex(data) {

    var re = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,15}$/;
    return re.test(String(data));
  }

  validateEmail(email) {
    var re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(String(email).toLowerCase());
  }
}
