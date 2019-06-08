import { TeacherService } from './../../srvices/teacher.service';
import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams, ToastController } from 'ionic-angular';
import { TGlobalProvider } from '../../providers/t-global/t-global';
import {DataService} from "../../srvices/data.service";

/**
 * Generated class for the TLeaveLetterPage page.
 *
 * See https://ionicframework.com/docs/components/#navigation for more info on
 * Ionic pages and navigation.
 */

@IonicPage()
@Component({
  selector: 'page-t-leave-letter',
  templateUrl: 't-leave-letter.html',
})
export class TLeaveLetterPage {
  leaveReason:any;
  fromDate:any;
  toDate:any;
  reasonDetails:any;
  staffName:any;
  staffId: any;
  leaveApplicationBody = {
    reason: '',
    type: 'STAFF',
  	schoolInfoId: null,
  	appliedStaffId: null,
  	fromLeaveDate: '',
    toLeaveDate:'',
    description: ''
  };
  isClicked = false;
  constructor(public navCtrl: NavController, public navParams: NavParams, private teacherService: TeacherService, public tGlobal: TGlobalProvider,
              private ds: DataService, private toastCtrl: ToastController,) {
    this.fromDate = this.navParams.get('fromDate');
    this.toDate = this.navParams.get('toDate');
    this.staffId = this.tGlobal.teacherId;
    this.leaveApplicationBody.appliedStaffId = this.staffId;
    this.leaveApplicationBody.fromLeaveDate = this.fromDate;
    this.leaveApplicationBody.toLeaveDate = this.toDate;
    this.leaveApplicationBody.schoolInfoId = this.ds.getUser()['schoolInfoId'];
    let user = this.ds.getUser();
    this.staffName = user.firstName;
    if (user.middleName) {
      this.staffName += ' ' + user.middleName;
    }
    if (user.lastName) {
      this.staffName += ' ' + user.lastName;
    }
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad TLeaveLetterPage');
  }

  submit() {
    if (this.isClicked) {
      return;
    }
    console.log('submit');
    if (!this.leaveReason) {
      this.ds.presentToast('Select reason of your leave');
      return;
    }
    if (!this.reasonDetails) {
      this.ds.presentToast('Give reason details');
      return;
    }
    if(this.leaveReason) {
      this.leaveApplicationBody.reason = this.leaveReason;
      this.leaveApplicationBody.description = this.reasonDetails;
      console.log(this.leaveApplicationBody);
      this.isClicked = true;
      this.teacherService.createStaffLeaveApplication(this.leaveApplicationBody).subscribe((res)=> {
        this.isClicked = false;
        if (res) {
          console.log(res);
          this.presentToast();
        }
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
