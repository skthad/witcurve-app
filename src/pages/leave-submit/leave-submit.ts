import { Component } from '@angular/core';
import {IonicPage, NavController, NavParams, ToastController} from 'ionic-angular';
import {SchoolMailService} from "../../srvices/school-mail.service";
import {DataService} from "../../srvices/data.service";

/**
 * Generated class for the LeaveSubmitPage page.
 *
 * See https://ionicframework.com/docs/components/#navigation for more info on
 * Ionic pages and navigation.
 */

@IonicPage()
@Component({
  selector: 'page-leave-submit',
  templateUrl: 'leave-submit.html',
})
export class LeaveSubmitPage {
  fromDate:any;
  toDate:any;
  leaveReason: any;
  reasonDetails: string;
  studentName = '';
  user;
  guardians;
  guardianId;
  isClicked = false;
  numLeaves;
  constructor(public navCtrl: NavController, public navParams: NavParams,
              public toastCtrl: ToastController,
              private schoolMailService: SchoolMailService,
              private ds: DataService) {
    this.fromDate = this.navParams.get('fromDate');
    this.toDate = this.navParams.get('toDate');
    this.numLeaves = this.navParams.get('numLeaves');
    this.user = this.ds.getUser();
  }

  ionViewWillEnter() {
    if (this.user.firstName) {
      this.studentName += this.user['firstName'];
    }
    if (this.user.middleName) {
      this.studentName += ' '+ this.user['middleName'];
    }
    if (this.user.lastName) {
      this.studentName += ' '  +this.user['lastName'];
    }
    this.getGuardians();
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad LeaveSubmitPage');
  }

  getGuardians() {
    this.schoolMailService.getGuardiansByStudentId(this.user['studentId'])
      .subscribe( (data) => {
        this.guardians = data;
      }, (error) => {

      });
  }

  submit() {
    if (this.isClicked) {
      return;
    }
    if ( !(this.leaveReason && this.leaveReason.length > 0)) {
      let toast = this.toastCtrl.create({
        message: 'Please select leave Reason',
        duration: 3000,
        position: 'top'
      });
      toast.present();
      return;
    } else if (!(this.reasonDetails && this.reasonDetails.length > 0)) {
      let toast = this.toastCtrl.create({
        message: 'Please select Reason details',
        duration: 3000,
        position: 'top'
      });
      toast.present();
      return;
    } else {
      let toDate = new Date(this.toDate).toLocaleDateString('sv-SE');
      let fromDate = new Date(this.fromDate).toLocaleDateString('sv-SE');
      this.isClicked = true;
      this.schoolMailService.createLeaveApplication(this.leaveReason, 'STUDENT', this.user['schoolInfoId'], this.user['studentId'], this.guardianId, fromDate, toDate, this.reasonDetails)
        .subscribe((data) => {
          this.isClicked = false;
          this.presentToast();
        }, (error) => {
          this.isClicked = false;
        });
    }
  }
  presentToast() {
    let toast = this.toastCtrl.create({
      message: 'Leave Letter Submitted Successfully',
      duration: 1500,
      position: 'top'
    });

    this.navCtrl.popTo(this.navCtrl.getByIndex(this.navCtrl.length() - 3));

    toast.present();
  }
}
