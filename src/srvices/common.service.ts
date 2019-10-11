import {Injectable} from '@angular/core';
import * as moment from "moment";
import {Platform} from "ionic-angular";
import { File } from '@ionic-native/file';
import { FileOpener } from '@ionic-native/file-opener';


@Injectable()
export class CommonService {

  constructor(private plt: Platform,
              private file: File,
              private fileOpener: FileOpener) {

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

  openPDF(data, loader, fileName?) {

      if (this.plt.is('cordova')) {
          var blob = new Blob([data], { type: 'application/pdf' });

          // Save the PDF to the data Directory of our App
          this.file.writeFile(this.file.dataDirectory, fileName ? fileName :'gradeCard.pdf', blob, { replace: true }).then(fileEntry => {
            console.log(fileEntry);
            // Open the PDf with the correct OS tools
          }).catch( (error) => {
            console.log(error);
          });
          setTimeout(() => {
            loader.dismiss();
            this.fileOpener.open(this.file.dataDirectory + (fileName ? fileName : 'gradeCard.pdf'), 'application/pdf');
          }, 2000);
      } else {
        var file = new Blob([data], {type: 'application/pdf'});
        var fileURL = window.URL.createObjectURL(file);
        loader.dismiss();
        window.location.href = fileURL;
      }



    }


}
