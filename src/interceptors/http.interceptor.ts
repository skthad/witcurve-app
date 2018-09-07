import {Injectable} from '@angular/core';
import {HttpEvent, HttpHandler, HttpInterceptor, HttpRequest, HttpResponse} from '@angular/common/http';
import {Observable} from 'rxjs/Observable';
// import {ErrorModal} from '../pages/modals/error-modal/error-modal';
import {ModalController} from 'ionic-angular';

@Injectable()
export class CustomHttpInterceptor implements HttpInterceptor {

  isConnected: Observable<boolean>;
  modalOpen = false;
  constructor( private modalCtrl: ModalController) {
    this.modalOpen = false;
  }
  intercept(
    req: HttpRequest<any>,
    next: HttpHandler
  ): Observable<HttpEvent<any>> {
    let flag = false;
    this.checkInterNet();
    this.isConnected.subscribe((flag1) => {flag = flag1;});
    if (flag) {
      const duplicate = req.clone({ headers: req.headers.set('token', 'witcurve-world-12219009') });
      return next.handle(duplicate).do(event => {
        if (event instanceof HttpResponse) {
          //console.log(event);
        }
      }).timeout(60000).catch(err => {
        this.handleError(err);
        return Observable.throw(err);
      });
    } else {
      const error = {
        status: 90,
        message: 'Please check your internet and try again.',
        statusText: 'Please check your internet and try again.'
      };
      this.handleError(error);
      return Observable.throw(error);
    }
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

  handleError(errorObject) {
    /*if (!this.modalOpen && (errorObject.status === 404 || errorObject.status == 90  || errorObject.status == 500 || errorObject.status === 408 || errorObject.name === 'TimeoutError' || errorObject.status === 406) ) {
      this.modalOpen = true;
      const modalRef = this.modalCtrl.create(ErrorModal, {errorObject: errorObject});
      modalRef.present();
      modalRef.onDidDismiss(() => {
        this.modalOpen = false;
      });
    }*/
  }
}
