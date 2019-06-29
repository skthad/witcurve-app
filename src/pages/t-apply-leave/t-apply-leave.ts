import { TLeaveLetterPage } from './../t-leave-letter/t-leave-letter';
import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams, ToastController } from 'ionic-angular';
import { SchoolMailService } from '../../srvices/school-mail.service';
import { DataService } from '../../srvices/data.service';
import {CalendarComponentOptions, CalendarModalOptions} from "ion2-calendar";

/**
 * Generated class for the TApplyLeavePage page.
 *
 * See https://ionicframework.com/docs/components/#navigation for more info on
 * Ionic pages and navigation.
 */

@IonicPage()
@Component({
  selector: 'page-t-apply-leave',
  templateUrl: 't-apply-leave.html',
})
export class TApplyLeavePage {
  staffName: string = '';
  fromDate: any;
  toDate: any;
  workingDays;
  missingContent = '"Math Test", "English Quiz"';
  iUnderstand: boolean;
  user;
  type = 'js-date';
  dateRange: { from: string; to: string; };
  optionsRange: CalendarComponentOptions = {
    pickMode: 'range',
    from: new Date(),
    to: 0
  };
  fromDateClicked = false;
  constructor(public navCtrl: NavController, public navParams: NavParams, public toastCtrl: ToastController,
    private schoolMailService: SchoolMailService,
    private ds: DataService) {
    this.user = this.ds.getUser();
    console.log('iuser', this.user);
    if (this.user.firstName) {
      this.staffName += this.user['firstName'];
    }
    if (this.user.middleName) {
      this.staffName += ' ' + this.user['middleName'];
    }
    if (this.user.lastName) {
      this.staffName += ' ' + this.user['lastName'];
    }
    this.optionsRange.from = this.user['termStartDate'];
    this.optionsRange.to = this.user['termEndDate'];
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad ApplyleavePage');
  }

  fromDateChanged(event) {
    this.fromDate = event;
    if (!this.toDate || (new Date(this.toDate) <= new Date(this.fromDate))) {
      this.toDate = event;
    }
    this.getLeavesCount();
  }

  onChange(event) {
    if ((this.toDate > new Date(event.time).toLocaleDateString('sv-SE')) && !this.fromDateClicked) {
      this.toDate = null;
      this.workingDays = 0;
    }
    this.fromDate = new Date(event.time).toLocaleDateString('sv-SE');
    if (!this.toDate) {
      this.toDate = this.fromDate;
    }
    if (this.toDate && this.toDate >= this.fromDate) {
      this.getLeavesCount();
    } else {
      this.toDate = null;
      this.workingDays = 0;
    }
    this.fromDateClicked = true;
    // this.fromDate = new Date(this.dateRange.from);
    // this.toDate = new Date(this.dateRange.to);
  }

  onChangeEnd(event) {
    this.toDate = new Date(event.time).toLocaleDateString('sv-SE');
    if (this.toDate >= this.fromDate) {
      this.getLeavesCount();
    } else {
      this.fromDate = null;
      this.workingDays = 0;
    }

    setTimeout( () => {
      this.fromDateClicked = false;
    }, 0);
  }

  toDateChanged(event) {
    this.toDate = event;
    if (!this.fromDate || (new Date(this.fromDate) >= new Date(this.toDate))) {
      this.fromDate = event;
    }
    this.getLeavesCount();
  }

  getLeavesCount() {
    let toDate = new Date(this.toDate).toLocaleDateString('sv-SE');
    let fromDate = new Date(this.fromDate).toLocaleDateString('sv-SE');
    this.schoolMailService.getLeaveCount(fromDate, toDate, this.user['schoolInfoId'])
      .subscribe((data) => {
        this.workingDays = data;
      }, (error) => {

      });
  }

  goToNext() {
    if (this.toDate >= this.fromDate) {
      // if(this.iUnderstand) {
      if (this.workingDays && this.workingDays > 0) {
        console.log('acknowledgement given');
        console.log('toDate given', this.toDate);
        console.log('fromDate given ', this.fromDate);
        this.navCtrl.push(TLeaveLetterPage, {
          fromDate: this.fromDate,
          toDate: this.toDate,
          numLeaves: this.workingDays
        });
      } else {
        let toast = this.toastCtrl.create({
          message: 'There is no working days in this period',
          duration: 3000,
          position: 'top'
        });
        toast.present();
      }
      /*else {
        let toast = this.toastCtrl.create({
          message: 'Please select I understand to acknowledge the missing activities.',
          duration: 3000,
          position: 'bottom'
        });
        toast.present();
      }*/
    }
    else {
      let toast = this.toastCtrl.create({
        message: 'Please select appropriate dates',
        duration: 3000,
        position: 'bottom'
      });
      toast.present();
    }
  }

}
