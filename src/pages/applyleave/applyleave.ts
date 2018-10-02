import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams, ToastController } from 'ionic-angular';
import { LeaveSubmitPage } from '../leave-submit/leave-submit';

/**
 * Generated class for the ApplyleavePage page.
 *
 * See https://ionicframework.com/docs/components/#navigation for more info on
 * Ionic pages and navigation.
 */

@IonicPage()
@Component({
  selector: 'page-applyleave',
  templateUrl: 'applyleave.html',
})
export class ApplyleavePage {
  studentName: string = 'Mahendra Varma';
  fromDate: any;
  toDate: any;
  workingDays: number = 4;
  missingContent = '"Math Test", "English Quiz"';
  iUnderstand: boolean;
  constructor(public navCtrl: NavController, public navParams: NavParams, public toastCtrl: ToastController) {
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad ApplyleavePage');
  }

  fromDateChanged(event) {
    this.fromDate = event;
    if (!this.toDate || (new Date(this.toDate) < new Date(this.fromDate))) {
      this.toDate = event;
    }
  }

  toDateChanged(event) {
    this.toDate = event;
    if (!this.fromDate || (new Date(this.fromDate) > new Date(this.toDate))) {
      this.fromDate = event;
    }
  }

  goToNext() {
    if (this.toDate > this.fromDate) {
      if(this.iUnderstand) {
        console.log('acknowledgement given');
        console.log('toDate given', this.toDate);
        console.log('fromDate given ', this.fromDate);
          this.navCtrl.push(LeaveSubmitPage, {
            fromDate: this.fromDate,
            toDate: this.toDate
          });
      } else {
        let toast = this.toastCtrl.create({
          message: 'Please select I understand to acknowledge the missing activities.',
          duration: 3000,
          position: 'bottom'
        });
        toast.present();
      }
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
