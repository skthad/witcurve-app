import {Injectable} from '@angular/core';
import * as moment from "moment";


@Injectable()
export class CommonService {

  constructor() {

  }

  getPopulatedHoliday(datas) {
    let length = datas.length;
    for (let i = 0; i< length; i++) {
      let data = datas[i];
      if (data.type === 'HOLIDAY') {
        let date = data.date;
        let endDate  = data.endDate;
        if (date != endDate) {
          let startDate = moment(date).add(1, 'd');
          let someEndDate = moment(endDate);
          for (let p = startDate; p <= someEndDate; p = p.add(1, 'd')) {
            let someDatas = Object.assign({}, data);
            someDatas.date =  moment(p).format('YYYY-MM-DD');
            datas.push(someDatas);
          }
        }
      }
    }
    return datas;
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
