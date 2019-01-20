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

  constructor(private storage: Storage, private alertCtrl: AlertController,
              private toastCtrl: ToastController,
              private ds: DataService ) { }

  // Intercepts all HTTP requests!
  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {

    let promise = this.storage.get('my_token');

    return Observable.fromPromise(promise)
      .mergeMap(token => {
        let clonedReq = this.addToken(request, token);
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
              toast.present();
            }
            if (error.status === 500) {
              let alert = this.alertCtrl.create({
                title: 'Server Error',
                message: 'Server error, Please try again later',
                buttons: ['OK']
              });
              alert.present();

            }
            /*let alert = this.alertCtrl.create({
              title: error.name,
              message: msg,
              buttons: ['OK']
            });
            alert.present();*/

            // Pass the error to the caller of the function
            return _throw(error);
          })
        );
      });
  }

  // Adds the token to your headers if it exists
  private addToken(request: HttpRequest<any>, token: any) {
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
  }
}
