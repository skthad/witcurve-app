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
  constructor(public navCtrl: NavController, public navParams: NavParams, private teacherService: TeacherService, public tGlobal: TGlobalProvider,
              private ds: DataService, private toastCtrl: ToastController,) {
    this.fromDate = this.navParams.get('fromDate');
    this.toDate = this.navParams.get('toDate');
    this.staffId = this.tGlobal.teacherId;
    this.leaveApplicationBody.appliedStaffId = this.staffId;
    this.leaveApplicationBody.fromLeaveDate = this.fromDate;
    this.leaveApplicationBody.toLeaveDate = this.toDate;
    this.leaveApplicationBody.schoolInfoId = this.ds.getUser()['schoolInfoId'];
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad TLeaveLetterPage');
  }

  submit() {
    console.log('submit');
    if (!this.leaveReason) {
      this.ds.presentToast('Select reason of your leave');
      return
    }
    if (!this.reasonDetails) {
      this.ds.presentToast('Give reason details');
      return;
    }
    if(this.leaveReason) {
      this.leaveApplicationBody.reason = this.leaveReason;
      this.leaveApplicationBody.description = this.reasonDetails;
      console.log(this.leaveApplicationBody);
      this.teacherService.createStaffLeaveApplication(this.leaveApplicationBody).subscribe((res)=> {
        if (res) {
          console.log(res);
          this.presentToast();
        }
      });
    }
    
  }

  presentToast() {
    let toast = this.toastCtrl.create({
      message: 'Leave Letter Submitted Successfully',
      duration: 1500,
      position: 'top'
    });
  
    toast.onDidDismiss(() => {
      console.log('Dismissed toast');
      this.navCtrl.pop().then(() => this.navCtrl.pop());
    });
  
    toast.present();
  }

}
