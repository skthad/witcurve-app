import { Component, Input, Output, EventEmitter } from '@angular/core';
import * as moment from 'moment';
import * as _ from "lodash";
import {DataService} from "../../srvices/data.service";

@Component({
    selector: 'ion-calendar-witcurve',
    template: `
      <div class="position-relative">
        <ion-grid>
            <ion-row justify-content-center>
                <ion-col col-auto (click)="back()">
                    <ion-icon name="ios-arrow-back" ></ion-icon>
                </ion-col>
                <ion-col col-auto>
                    <div>{{displayMonth + 1 | monthName:lang}} {{displayYear}}</div>
                </ion-col>
                <ion-col col-auto (click)="forward()">
                    <ion-icon name="ios-arrow-forward" ></ion-icon>
                </ion-col>
            </ion-row>
    
            <ion-row>
                <ion-col class="center calendar-header-col" *ngFor="let head of weekHead">{{head}}</ion-col>
            </ion-row>
    
            <ion-row class="calendar-row" *ngFor="let week of weekArray;let i = index">
                <ion-col class="center calendar-col" (click)="daySelect(day,i,j)"
                *ngFor="let day of week;let j = index"
                [ngClass]="[day.isThisMonth?'this-month':'not-this-month',day.isToday?'today':'',day.isSelect?'select':'']">
                    {{day.date}}
                    <span class="eventBlip" [ngClass]="[day.class]" *ngIf="day.hasEvent || day.hasExam"></span>
                </ion-col>
            </ion-row>
    
        </ion-grid>
        <!--<button class="abs-btn" ion-button small (click)="today()" [ngClass]="lastSelect - 1=== currentDate ? 'in-active': '' " color="backg">TODAY</button>-->
      </div>
`
})

export class Calendar {

    @Output() onDaySelect = new EventEmitter<dateObj>();
    @Output() onMonthSelect = new EventEmitter<any>();
    @Input() events: Array<singularDate> = [];
    @Input() selectedDated: any;
    @Input() lang: string;

    currentYear: number = moment().year();
    currentMonth: number = moment().month();
    currentDate: number = moment().date();
    currentDay: number = moment().day();

    selectedYear: number;
    selectedMonth: number;
    selectedDate: number;
    selectedDay: number;

    displayYear: number = moment().year();
    displayMonth: number = moment().month();

    dateArray: Array<dateObj> = []; // Array for all the days of the month
    weekArray = []; // Array for each row of the calendar
    lastSelect: number = 0; // Record the last clicked location
    lastSelectMonth: number = 0; // Record the last clicked location
    lastSelectYear: number = 0; // Record the last clicked location

    weekHead: string[] = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    monthsData;
    monthExams;

    constructor(private ds: DataService) {

      // this.createMonth(this.displayYear, this.displayMonth);
      this.ds.getMonthsDataAsObservable()
        .subscribe((data) => {
          this.monthsData = data;
          this.setEvents();
        });
      this.ds.getMonthsExamData()
        .subscribe((data) => {
        this.monthExams = data;
        this.setExams();
        });
    }


    setExams() {
      for (var i = 0; i< this.dateArray.length; i++) {
        if (this.monthExams.has(moment(this.dateArray[i]).format('YYYY-MM-DD'))) {
          this.dateArray[i].hasExam = true;
          this.dateArray[i].class = 'test-blip';
        }
      }
    }

    setEvents() {
      for (var i = 0; i< this.dateArray.length; i++) {
        if (this.monthsData.has(moment(this.dateArray[i]).format('YYYY-MM-DD'))) {
          this.dateArray[i].hasEvent = true;
          let array = this.monthsData.get(moment(this.dateArray[i]).format('YYYY-MM-DD'));
          for (let data of array) {
            if (data.type === 'HOLIDAY')  {
              this.dateArray[i].class = 'holiday-blip';
              break;
            } else  if (  data.type === 'SCHOOL_EVENT') {
              this.dateArray[i].class = 'school-event-blip';
              break;
            }
            else if (data.type === 'TEST' || data.type === 'ASSIGNMENT' || data.type === 'PERIODIC_TEST') {
              this.dateArray[i].class = 'test-blip';
            }
          }
        }

      }
    }

  ngOnInit() {
      if (this.selectedDated) {
        this.today(moment(this.selectedDated).month(), moment(this.selectedDated).year(), moment(this.selectedDated).date());
      } else {
        this.today();
      }

    }

    ngOnChanges() {
      this.createMonth(this.displayYear, this.displayMonth);
    }

    ngAfterContentInit() {
     /* if (this.selectedDated) {
        this.selectedYear = moment(this.selectedDated).year();
        this.selectedMonth = moment(this.selectedDated).month();
        this.selectedDate = moment(this.selectedDated).date();
        this.selectedDay = moment(this.selectedDated).day();
        this.displayYear = moment(this.selectedDated).year();
        this.displayMonth = moment(this.selectedDated).month();
        var firstOfMonth = moment("" + this.selectedYear + "-" + (this.selectedMonth + 1) + "-1"); //saturday
        var day = firstOfMonth.day();
        let dayObj = {year: this.selectedDay, month: this.selectedMonth, date: this.selectedDate, isThisMonth: true, isToday: false, isSelect: false, hasEvent: false,}
        setTimeout(() => {
          this.daySelect(dayObj, Math.ceil((day + this.selectedDate) / 7) - 1, this.selectedDay);
        }, 0)
*/
      // }
      /*console.log(this.selectedDated);
      if (!this.lang) { this.lang = 'en'; }
      if (this.lang === 'es') {
        this.weekHead = ['Dom', 'Lun', 'Mar', 'Mie', 'Jue', 'Vie', 'Sab'];
      }*/
    }

    showSelectedDate() {
      this.displayYear = this.selectedYear;
      this.displayMonth = this.selectedMonth;
      this.createMonth(this.selectedYear, this.selectedMonth);

      // Mark today as a selection
      let todayIndex = _.findIndex(this.dateArray, {
        year: this.selectedYear,
        month: this.selectedMonth,
        date: this.selectedDate,
        isThisMonth: true
      })
      this.lastSelect = todayIndex;
      this.lastSelectMonth = this.selectedMonth;
      this.lastSelectYear = this.selectedYear;
      this.dateArray[todayIndex].isSelect = true;

      this.onDaySelect.emit(this.dateArray[todayIndex]);
    }

    // Jump to today
    today(pushMonth?, pushYear?, pushDate?) {
        this.displayYear = pushYear ? pushYear : this.currentYear;
        this.displayMonth = (pushMonth == 0) ? 0: (pushMonth ? pushMonth : this.currentMonth);
        this.createMonth(this.displayYear, this.displayMonth);

        // Mark today as a selection
        let todayIndex = _.findIndex(this.dateArray, {
            year: this.displayYear,
            month: this.displayMonth,
            date: (pushDate == 0) ? 0: (pushDate ? pushDate : this.currentDate),
            isThisMonth: true
        })
      if (this.lastSelect) {
        this.dateArray[this.lastSelect].isSelect = false;
      }
      // if (this.currentMonth == this.displayMonth && this.currentYear == this.displayYear) {
        this.lastSelect = todayIndex;
      // }
      this.dateArray[todayIndex].isSelect = true;
      this.lastSelectMonth = this.displayMonth;
      this.lastSelectYear = this.displayYear;
      if (todayIndex > -1) {

      }
        this.onDaySelect.emit(this.dateArray[todayIndex]);
    }

    isInEvents(year, month, date) {
      var i=0, len=this.events.length;
      for (; i<len; i++) {
        if (this.events[i].year == year && this.events[i].month == month && this.events[i].date == date) {
          return true;
        }
      }
      return false;
    }

    createMonth(year: number, month: number) {
        this.dateArray = []; // Clear last month's data
        this.weekArray = []; // Clear week data

        let firstDay;
        // The day of the week on the first day of the current month of
        // selection determines how many days to take out last month. Sunday
        // does not show last month, Monday shows the previous month, Tuesday
        // shows the last two days

        let preMonthDays; // The number of days for the previous month
        let monthDays; // The number of days for the month
        let weekDays: Array<dateObj> = [];

        firstDay = moment({ year: year, month: month, date: 1 }).day();
        // The number of days last month
        if (month === 0) {
            preMonthDays = moment({ year: year - 1, month: 11 }).daysInMonth();
        } else {
            preMonthDays = moment({ year: year, month: month - 1 }).daysInMonth();
        }
        // The number of days this month
        monthDays = moment({ year: year, month: month }).daysInMonth();

        // PREVIOUS MONTH
        // Add the last few days of the previous month to the array
        if (firstDay !== 7) { // Sunday doesn't need to be shown for the previous month
            let lastMonthStart = preMonthDays - firstDay + 1; // From the last few months start
            for (let i = 0; i < firstDay; i++) {
                if (month === 0) {
                    this.dateArray.push({
                        year: year,
                        month: 11,
                        date: lastMonthStart + i,
                        isThisMonth: false,
                        isToday: false,
                        isSelect: false,
                        hasEvent: (this.isInEvents(year, 11, lastMonthStart+i)) ? true : false,
                    })
                } else {
                    this.dateArray.push({
                        year: year,
                        month: month - 1,
                        date: lastMonthStart + i,
                        isThisMonth: false,
                        isToday: false,
                        isSelect: false,
                        hasEvent: (this.isInEvents(year, month-1, lastMonthStart+i)) ? true : false,
                    })
                }

            }
        }

        // Add the numeral for this month to the array
        for (let i = 0; i < monthDays; i++) {
            this.dateArray.push({
                year: year,
                month: month,
                date: i + 1,
                isThisMonth: true,
                isToday: false,
                isSelect: false,
                hasEvent: (this.isInEvents(year, month, i+1)) ? true : false,
            })
        }

        if (this.currentYear === year && this.currentMonth === month) {
            let todayIndex = _.findIndex(this.dateArray, {
                year: this.currentYear,
                month: this.currentMonth,
                date: this.currentDate,
                isThisMonth: true
            });
          this.dateArray[todayIndex].isToday = true;

        }
      if (!this.lastSelect) {
        let todayIndex = _.findIndex(this.dateArray, {
          year: this.currentYear,
          month: this.currentMonth,
          date: this.currentDate,
          isThisMonth: true
        });
        this.lastSelect = todayIndex;
        this.lastSelectMonth = this.currentMonth;
        this.lastSelectYear = this.currentYear;
        this.dateArray[todayIndex].isSelect = true;
      } else {
        if (this.lastSelectYear === year && this.lastSelectMonth === month) {
          this.dateArray[this.lastSelect].isSelect = true;
        }
      }

        // Add the number of days next month to the array, with some months showing 6 weeks and some months showing 5 weeks
        if (this.dateArray.length % 7 !== 0) {
            let nextMonthAdd = 7 - this.dateArray.length % 7
            for (let i = 0; i < nextMonthAdd; i++) {
                if (month === 11) {
                    this.dateArray.push({
                        year: year,
                        month: 0,
                        date: i + 1,
                        isThisMonth: false,
                        isToday: false,
                        isSelect: false,
                        hasEvent: (this.isInEvents(year, 0, i+1)) ? true : false,
                    })
                } else {
                    this.dateArray.push({
                        year: year,
                        month: month + 1,
                        date: i + 1,
                        isThisMonth: false,
                        isToday: false,
                        isSelect: false,
                        hasEvent: (this.isInEvents(year, month+1, i+1)) ? true : false,
                    })
                }

            }
        }

        // All date data is now added to the dateArray array

        // Insert the date data into the new array every seven days
        for (let i = 0; i < this.dateArray.length / 7; i++) {
            for (let j = 0; j < 7; j++) {
                weekDays.push(this.dateArray[i * 7 + j]);
            }
            this.weekArray.push(weekDays);
            weekDays = [];
        }
    }

    back() {
        // Decrementing the year if necessary
        if (this.displayMonth === 0) {
            this.displayYear--;
            this.displayMonth = 11;
        } else {
            this.displayMonth--;
        }
        this.onMonthSelect.emit({
          'year': this.displayYear,
          'month': this.displayMonth
        });
        this.createMonth(this.displayYear, this.displayMonth);
    }

    forward() {
        // Incrementing the year if necessary
        if (this.displayMonth === 11) {
            this.displayYear++;
            this.displayMonth = 0;
        } else {
            this.displayMonth++;
        }
        this.onMonthSelect.emit({
          'year': this.displayYear,
          'month': this.displayMonth
        });
        this.createMonth(this.displayYear, this.displayMonth);
    }

    // Select a day, click event
    daySelect(day, i, j) {
        // First clear the last click status
        if (this.dateArray[this.lastSelect]) {
          this.dateArray[this.lastSelect].isSelect = false;
        }
        // Store this clicked status
        this.lastSelect = i * 7 + j;
        this.lastSelectMonth = this.displayMonth;
        this.lastSelectYear = this.displayYear;
        this.dateArray[i * 7 + j].isSelect = true;

        this.onDaySelect.emit(day);
    }
}

interface singularDate {
  year: number,
  month: number,
  date: number
}

// Each grid item of a calendar
interface dateObj {
    year: number,
    month: number,
    date: number, // What's the date?
    isThisMonth: boolean, // Is this the currently selected month?
    isToday?: boolean,
    isSelect?: boolean,
    hasEvent?: boolean,
    class?: string,
  hasExam?: boolean
}
