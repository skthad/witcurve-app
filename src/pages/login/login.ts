import { TeacherService } from './../../srvices/teacher.service';
import { Component } from '@angular/core';
import {AlertController, IonicPage, ModalController, NavController, NavParams} from 'ionic-angular';
import { RequestOtpPage } from '../request-otp/request-otp';
import { DataService } from "../../srvices/data.service";
import { ParentService } from "../../srvices/parent.service";
import { TGlobalProvider } from '../../providers/t-global/t-global';
import { Storage } from "@ionic/storage";
import { PasswordLoginPage } from "../password-login/password-login";
import {TermsAndConditionPage} from "../terms-and-condition/terms-and-condition";
import {PrivacyPolicyPage} from "../privacy-policy/privacy-policy";
import {TermsPoliciesPopup} from "../modals/terms-policies-popup/terms-policies-popup";
import {environment} from "../../environments/environment";

/**
 * Generated class for the LoginPage page.
 *
 * See https://ionicframework.com/docs/components/#navigation for more info on
 * Ionic pages and navigation.
 */

@IonicPage()
@Component({
  selector: 'page-login',
  templateUrl: 'login.html',
})
export class LoginPage {
  isParent: boolean;
  loginType;
  id;
  termsAccepted = true;
  error;
  isTeacher: boolean;
  isClicked: boolean = false;
  addingUser;

  constructor(public navCtrl: NavController, public navParams: NavParams, public ds: DataService,
    private parentService: ParentService,
    private alertCtrl: AlertController,
    private modalCtrl: ModalController,
    private teacherService: TeacherService,
    public tGlobal: TGlobalProvider) {
    this.loginType = this.navParams.get('loginType');
    this.addingUser = this.navParams.get('addingUser');
    this.loginType == 'Parent' ? this.isParent = true : this.isParent = false;
    this.loginType == 'Teacher' ? this.isTeacher = true : this.isTeacher = false;
    this.ds.setLoginType(this.loginType);
  }

  ionViewWillEnter() {
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad LoginPage');
  }

  showAgreePopUp() {
    let modal = this.modalCtrl.create(TermsPoliciesPopup);
    modal.present();
    modal.onDidDismiss( () => {
      this.startLogin();
    });
    // this.navCtrl.push(TermsPoliciesPopup);

  }

  startLogin() {

    if (this.id && this.termsAccepted) {
      this.error = null;
      if (this.ds.getTermsPolicies()) {
       this.getUserInfo()
      } else {
        this.showAgreePopUp();
      }
    } else if (!this.id) {
      this.error = 'Please enter id';
    } else if (!this.termsAccepted) {
      this.error = 'Please Accept the Terms & conditions';
    }


  }

  getUserInfo() {
      // this.ds.setAdmissionId(this.id);
      if (!this.isClicked) {
        this.isClicked = true;
        if (this.isParent) {
          this.parentService.getUserByUsername(this.id, 'students')
            .subscribe((data) => {
              this.isClicked = false;
              let mobileNumbers = data['registeredMobileNumber'];
              let alternateMobileNumbers = data['alternateMobileNumbers'];
              let userName = data['userName'];
              let userId = data['userId'];
              let studentId = data['id'];
              let firstName = data['firstName'];
              let middleName = data['middleName'];
              let lastName = data['lastName'];
              let dateOfBirth = data['dateOfBirth'];
              let admissionId = data['admissionId'];
              let hasPassword;
              if (data['hasPassword']) {
                hasPassword = data['hasPassword'];
              }
              let gender = data['gender'];
              let user = {
                userName: userName,
                mobileNumbers: mobileNumbers,
                alternateMobileNumbers: alternateMobileNumbers,
                userId: userId,
                studentId: studentId,
                firstName: firstName,
                middleName: middleName,
                lastName: lastName,
                dateOfBirth: dateOfBirth,
                hasPassword: hasPassword,
                loginType: 'Parent',
                admissionId: admissionId,
                gender: gender
              };
              this.ds.setAdmissionId(admissionId);

              this.ds.setLoggingUser(user);
              if (!data['hasPassword']){
                this.navCtrl.push(RequestOtpPage, { loginType: this.loginType,
                addingUser: this.addingUser
                });
              } else {
                this.navCtrl.push(PasswordLoginPage, { loginType: this.loginType,
                  addingUser: this.addingUser
                });
              }
            }, (error) => {
              this.isClicked = false;
            });
      }
      else if (this.isTeacher) {
        console.log('clicked');
      //   let data = {
      //     "id_token": "eyJhbGciOiJIUzUxMiJ9.eyJzdWIiOiJ1c2VyNjgiLCJhdXRoIjoiUk9MRV9HVUFSRElBTiIsImV4cCI6MTU0NzExOTUxN30.gIbksAEzYc8fLoHmSJgGRwMlELo1JpjS81vWjgktk9CrOzjc8rgUvO-WQ3UMowbafPF_TCtryxP3xcKP7F6GHQ"
      // };
      // this.storage.set('my_token', data['id_token']);
      // this.navCtrl.push(SetPasswordPage , {loginType: this.loginType});
        // this.navCtrl.push(TabsTeacherPage);
        this.teacherService.getStaffDetailsByUserName(this.id)
          .subscribe( (data) => {
            this.isClicked = false;
            this.tGlobal.teacherDataPrimary = data;
            // this.tGlobal.teacherId =  4;
            this.tGlobal.teacherId = data['id'];
            this.tGlobal.teacherUserId = data['userId'];
            console.log(this.tGlobal.teacherDataPrimary, this.tGlobal.teacherId, this.tGlobal.teacherUserId);
            let primaryPhone = data['primaryPhone'];
            let secondaryPhone = data['secondaryPhone'];
            let userName = data['userName'];
            let staffId = data['id'];
            let userId= data['userId'];
            let firstName = data['firstName'];
            let middleName = data['middleName'];
            let lastName = data['lastName'];
            let address1 = data['address1'];
            let address2 = data['address2'];
            let dateOfBirth = data['dateOfBirth'];
            let city = data['city'];
            let hasPassword;
            if (data['hasPassword']) {
              hasPassword = data['hasPassword'];
            }
            let gender = data['gender'];
            let user = {
              userName: userName,
              firstName: firstName,
              middleName: middleName,
              lastName: lastName,
              address1: address1,
              address2: address2,
              city: city,
              dateOfBirth: dateOfBirth,
              primaryPhone: primaryPhone,
              secondaryPhone: secondaryPhone,
              staffId: staffId,
              userId: userId,
              hasPassword: hasPassword,
              loginType: 'Teacher',
              gender: gender
            };
            this.ds.setAdmissionId(userName.toString().split((environment.schoolInfoId + '-'))[1]);

              // this.ds.setUser(user);
              // this.navCtrl.push(RequestOtpPage, {loginType: this.loginType});

              this.ds.setLoggingUser(user);
              if (data['hasPassword']) {
                this.navCtrl.push(PasswordLoginPage, { loginType: this.loginType })
              } else {
                this.navCtrl.push(RequestOtpPage, { loginType: this.loginType });
              }
            }, (error) => {
              this.isClicked = false;
            });
        }
      }

  }

  openTermsAndCondition(section) {

    switch (section) {
      case 1:
        this.navCtrl.push(TermsAndConditionPage);
        break;
      case 2:
        this.navCtrl.push(PrivacyPolicyPage);
        break;
    }
  }
}
