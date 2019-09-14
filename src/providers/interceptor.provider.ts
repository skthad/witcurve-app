import {AlertController, ToastController} from 'ionic-angular';
import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Storage } from '@ionic/storage';

import { Observable } from 'rxjs';
import { _throw } from 'rxjs/observable/throw';
import { catchError, mergeMap } from 'rxjs/operators';
import {DataService} from "../srvices/data.service";

@Injectable()
export class InterceptorProvider implements HttpInterceptor {
  isConnected: Observable<boolean>;
  private modalOpen = false;
  constructor(private storage: Storage, private alertCtrl: AlertController,
              private toastCtrl: ToastController,
              private ds: DataService ) { }

  // Intercepts all HTTP requests!
  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {

    let promise = this.storage.get('my_token');

    return Observable.fromPromise(promise)
      .mergeMap(token => {
        let clonedReq = this.addToken(request, token);
        if (clonedReq) {
          return next.handle(clonedReq).pipe(
            catchError(error => {
              // Perhaps display an error for specific status codes here already?
              let msg = error.message;
              if (error.status === 401 && !(error.url.indexOf('/api/authenticate') > -1)) {
                this.ds.setLLoginError(error);
                this.ds.clearMobileDetails();
              }
              if (error.status === 400) {
                let toast = this.toastCtrl.create({
                  message: error['error']['Error Message'],
                  duration: 3000,
                  position: 'top'
                });
                if (!((error.url.indexOf('/api/user-mobile-end-points') > -1))) {
                  toast.present();
                }
              }
              if (error.status === 500) {
                this.showAlert('Server Error', 'Server error, Please try again later');
              }
              if (!error.status) {
                this.showAlert('Server Error', 'Server is not responding, please try again later');
              }
              return _throw(error);
            })
          ).timeout(30000)
        } else {
          let error = {
            status: 90,
            message: 'no internet'
          };
          // return Observable.empty<Response>();
          return _throw(error);
        }
      });
  }

  showAlert(title,  message) {
    let alert = this.alertCtrl.create({
      title: title,
      message: message,
      buttons: ['OK']
    });
    if (!this.modalOpen) {
      alert.present();
      this.modalOpen = true;
    }
    alert.onDidDismiss( () => {
      this.modalOpen = false;
    });

  }

  checkInterNet() {
    this.isConnected = Observable.merge(
      Observable.of(navigator.onLine),
      Observable.fromEvent(window, 'online').map(() => true),
      Observable.fromEvent(window, 'offline').map(() => false));
    return this.isConnected.subscribe( (data) => {
      //console.log(data);
      return data;
    });
  }

  // Adds the token to your headers if it exists
  private addToken(request: HttpRequest<any>, token: any) {
    let flag = false;
    this.checkInterNet();
    this.isConnected.subscribe((flag1) => {
      flag = flag1;
    });
    if (flag) {
      if (token) {
        let clone: HttpRequest<any>;
        clone = request.clone({
          setHeaders: {
            Accept: `application/json`,
            'Content-Type': `application/json`,
            Authorization: `Bearer ${token}`
          }
        });
        return clone;
      }

      return request;
    } else {
      this.showAlert('No Internet', 'Please check your internet and try again.');
    }
  }
}
