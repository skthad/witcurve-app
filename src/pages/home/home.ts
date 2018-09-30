import {Component, HostListener, ViewChild} from '@angular/core';
import {Content, ModalController, NavController} from 'ionic-angular';
import {AnnouncementParent} from "../modals/announcement-parent/announcement-parent";
import {ParentDiaryService} from "../../srvices/parent-diary.service";
import * as moment from 'moment';

@Component({
  selector: 'page-home',
  templateUrl: 'home.html'
})
export class HomePage {
  diaryData = [
    {
      "dailyUpdate": "“The Brook” Poem has been recited, so please revise the whole poem. Also revise articles and the grammar from 3rd chapter.",
      "areTestsPosted": true,
      "areTestsShecduled": true,
      "areAssignmentsPosted": true,
      "areAssignemntsDue": true,
      "hasAnnouncement": true,
      "isExam": false,
      "examCourse": null,
      "examType": null,
      "isHoliday": false,
      "holidayName": null,
      "isLeave": false,
      "isEvent": false,
      "date": "Saturday, 8 September 2018",
      "ttuDto": {
        "id": 1,
        "courseTeacherDTO": {
          "id": 1,
          "courseDTO": {
            "id": 1,
            "name": "English"
          },
          "teacherDTO": {
            "id": 1,
            "name": "goldy"
          }
        },
        "slotDTO": {
          "id": 1,
          "startTime": "09:30 AM",
          "endTime": "10:30 AM",
          "standardId": 1,
          "order": 1
        },
        "dayOfWeek": 1
      }
    },
    {
      "dailyUpdate": "Daily Update",
      "areTestsPosted": true,
      "areTestsShecduled": true,
      "areAssignmentsPosted": true,
      "areAssignemntsDue": true,
      "isExam": false,
      "examCourse": null,
      "examType": null,
      "isHoliday": false,
      "holidayName": null,
      "isLeave": false,
      "isEvent": false,
      "date": "Saturday, 8 September 2018",
      "ttuDto": {
        "id": 2,
        "courseTeacherDTO": {
          "id": 2,
          "courseDTO": {
            "id": 2,
            "name": "Science"
          },
          "teacherDTO": {
            "id": 2,
            "name": "goldy"
          }
        },
        "slotDTO": {
          "id": 2,
          "startTime": "10:30 AM",
          "endTime": "11:30 AM",
          "standardId": 1,
          "order": 2
        },
        "dayOfWeek": 1
      }
    },
    {
      "dailyUpdate": "“The Brook” Poem has been recited, so please revise the whole poem. Also revise articles and the grammar from 3rd chapter.",
      "areTestsPosted": true,
      "areTestsShecduled": true,
      "areAssignmentsPosted": true,
      "areAssignemntsDue": true,
      "isExam": false,
      "examCourse": null,
      "examType": null,
      "isHoliday": false,
      "holidayName": null,
      "isLeave": false,
      "isEvent": false,
      "date": "Saturday, 8 September 2018",
      "ttuDto": {
        "id": 1,
        "courseTeacherDTO": {
          "id": 1,
          "courseDTO": {
            "id": 1,
            "name": "English"
          },
          "teacherDTO": {
            "id": 1,
            "name": "goldy"
          }
        },
        "slotDTO": {
          "id": 1,
          "startTime": "09:30 AM",
          "endTime": "10:30 AM",
          "standardId": 1,
          "order": 1
        },
        "dayOfWeek": 1
      }
    },
    {
      "dailyUpdate": "Daily Update",
      "areTestsPosted": true,
      "areTestsShecduled": true,
      "areAssignmentsPosted": true,
      "areAssignemntsDue": true,
      "isExam": false,
      "examCourse": null,
      "examType": null,
      "isHoliday": false,
      "holidayName": null,
      "isLeave": false,
      "isEvent": false,
      "date": "Saturday, 8 September 2018",
      "ttuDto": {
        "id": 2,
        "courseTeacherDTO": {
          "id": 2,
          "courseDTO": {
            "id": 2,
            "name": "Science"
          },
          "teacherDTO": {
            "id": 2,
            "name": "goldy"
          }
        },
        "slotDTO": {
          "id": 2,
          "startTime": "10:30 AM",
          "endTime": "11:30 AM",
          "standardId": 1,
          "order": 2
        },
        "dayOfWeek": 1
      }
    },
    {
      "dailyUpdate": "“The Brook” Poem has been recited, so please revise the whole poem. Also revise articles and the grammar from 3rd chapter.",
      "areTestsPosted": true,
      "areTestsShecduled": true,
      "areAssignmentsPosted": true,
      "areAssignemntsDue": true,
      "isExam": false,
      "examCourse": null,
      "examType": null,
      "isHoliday": false,
      "holidayName": null,
      "isLeave": false,
      "isEvent": false,
      "date": "Saturday, 8 September 2018",
      "ttuDto": {
        "id": 1,
        "courseTeacherDTO": {
          "id": 1,
          "courseDTO": {
            "id": 1,
            "name": "English"
          },
          "teacherDTO": {
            "id": 1,
            "name": "goldy"
          }
        },
        "slotDTO": {
          "id": 1,
          "startTime": "09:30 AM",
          "endTime": "10:30 AM",
          "standardId": 1,
          "order": 1
        },
        "dayOfWeek": 1
      }
    },
    {
      "dailyUpdate": "Daily Update",
      "areTestsPosted": true,
      "areTestsShecduled": true,
      "areAssignmentsPosted": true,
      "areAssignemntsDue": true,
      "isExam": false,
      "examCourse": null,
      "examType": null,
      "isHoliday": false,
      "holidayName": null,
      "isLeave": false,
      "isEvent": false,
      "date": "Saturday, 8 September 2018",
      "ttuDto": {
        "id": 2,
        "courseTeacherDTO": {
          "id": 2,
          "courseDTO": {
            "id": 2,
            "name": "Science"
          },
          "teacherDTO": {
            "id": 2,
            "name": "goldy"
          }
        },
        "slotDTO": {
          "id": 2,
          "startTime": "10:30 AM",
          "endTime": "11:30 AM",
          "standardId": 1,
          "order": 2
        },
        "dayOfWeek": 1
      }
    },
    {
      "dailyUpdate": "“The Brook” Poem has been recited, so please revise the whole poem. Also revise articles and the grammar from 3rd chapter.",
      "areTestsPosted": true,
      "areTestsShecduled": true,
      "areAssignmentsPosted": true,
      "areAssignemntsDue": true,
      "isExam": false,
      "examCourse": null,
      "examType": null,
      "isHoliday": false,
      "holidayName": null,
      "isLeave": false,
      "isEvent": false,
      "date": "Saturday, 8 September 2018",
      "ttuDto": {
        "id": 1,
        "courseTeacherDTO": {
          "id": 1,
          "courseDTO": {
            "id": 1,
            "name": "English"
          },
          "teacherDTO": {
            "id": 1,
            "name": "goldy"
          }
        },
        "slotDTO": {
          "id": 1,
          "startTime": "09:30 AM",
          "endTime": "10:30 AM",
          "standardId": 1,
          "order": 1
        },
        "dayOfWeek": 1
      }
    },
    {
      "dailyUpdate": "Daily Update",
      "areTestsPosted": true,
      "areTestsShecduled": true,
      "areAssignmentsPosted": true,
      "areAssignemntsDue": true,
      "isExam": false,
      "examCourse": null,
      "examType": null,
      "isHoliday": false,
      "holidayName": null,
      "isLeave": false,
      "isEvent": false,
      "date": "Saturday, 8 September 2018",
      "ttuDto": {
        "id": 2,
        "courseTeacherDTO": {
          "id": 2,
          "courseDTO": {
            "id": 2,
            "name": "Science"
          },
          "teacherDTO": {
            "id": 2,
            "name": "goldy"
          }
        },
        "slotDTO": {
          "id": 2,
          "startTime": "10:30 AM",
          "endTime": "11:30 AM",
          "standardId": 1,
          "order": 2
        },
        "dayOfWeek": 1
      }
    },
    {
      "dailyUpdate": "Daily Update",
      "areTestsPosted": true,
      "areTestsShecduled": true,
      "areAssignmentsPosted": true,
      "areAssignemntsDue": true,
      "isExam": false,
      "examCourse": null,
      "examType": null,
      "isHoliday": false,
      "holidayName": null,
      "isLeave": false,
      "isEvent": false,
      "date": "22-03-2018",
      "ttuDto": {
        "id": 3,
        "courseTeacherDTO": {
          "id": 3,
          "courseDTO": {
            "id": 3,
            "name": "Science"
          },
          "teacherDTO": {
            "id": 3,
            "name": "goldy"
          }
        },
        "slotDTO": {
          "id": 3,
          "startTime": "09:30 AM",
          "endTime": "10:30 AM",
          "standardId": 1,
          "order": 1
        },
        "dayOfWeek": 2
      }
    },
    {
      "dailyUpdate": "Daily Update",
      "areTestsPosted": true,
      "areTestsShecduled": true,
      "areAssignmentsPosted": true,
      "areAssignemntsDue": true,
      "isExam": false,
      "examCourse": null,
      "examType": null,
      "isHoliday": false,
      "holidayName": null,
      "isLeave": false,
      "isEvent": false,
      "date": "22-03-2018",
      "courseName":"Science",
      "ttuDto": {
        "id": 4,
        "courseTeacherDTO": {
          "id": 4,
          "courseDTO": {
            "id": 4,
            "name": "Science"
          },
          "teacherDTO": {
            "id": 4,
            "name": "goldy"
          }
        },
        "slotDTO": {
          "id": 4,
          "startTime": "10:30 AM",
          "endTime": "11:30 AM",
          "standardId": 1,
          "order": 2
        },
        "dayOfWeek": 2
      }
    },
    {
      "dailyUpdate": "Daily Update",
      "areTestsPosted": true,
      "areTestsShecduled": true,
      "areAssignmentsPosted": true,
      "areAssignemntsDue": true,
      "isExam": false,
      "examCourse": null,
      "examType": null,
      "isHoliday": false,
      "holidayName": null,
      "isLeave": false,
      "isEvent": false,
      "date": "22-03-2018",
      "ttuDto": {
        "id": 3,
        "courseTeacherDTO": {
          "id": 3,
          "courseDTO": {
            "id": 3,
            "name": "Science"
          },
          "teacherDTO": {
            "id": 3,
            "name": "goldy"
          }
        },
        "slotDTO": {
          "id": 3,
          "startTime": "09:30 AM",
          "endTime": "10:30 AM",
          "standardId": 1,
          "order": 1
        },
        "dayOfWeek": 2
      }
    },
    {
      "dailyUpdate": "Daily Update",
      "areTestsPosted": true,
      "areTestsShecduled": true,
      "areAssignmentsPosted": true,
      "areAssignemntsDue": true,
      "isExam": false,
      "examCourse": null,
      "examType": null,
      "isHoliday": false,
      "holidayName": null,
      "isLeave": false,
      "isEvent": false,
      "date": "22-03-2018",
      "courseName":"Science",
      "ttuDto": {
        "id": 4,
        "courseTeacherDTO": {
          "id": 4,
          "courseDTO": {
            "id": 4,
            "name": "Science"
          },
          "teacherDTO": {
            "id": 4,
            "name": "goldy"
          }
        },
        "slotDTO": {
          "id": 4,
          "startTime": "10:30 AM",
          "endTime": "11:30 AM",
          "standardId": 1,
          "order": 2
        },
        "dayOfWeek": 2
      }
    },
    {
      "dailyUpdate": "Daily Update",
      "areTestsPosted": true,
      "areTestsShecduled": true,
      "areAssignmentsPosted": true,
      "areAssignemntsDue": true,
      "isExam": false,
      "examCourse": null,
      "examType": null,
      "isHoliday": false,
      "holidayName": null,
      "isLeave": false,
      "isEvent": false,
      "date": "22-03-2018",
      "ttuDto": {
        "id": 3,
        "courseTeacherDTO": {
          "id": 3,
          "courseDTO": {
            "id": 3,
            "name": "Science"
          },
          "teacherDTO": {
            "id": 3,
            "name": "goldy"
          }
        },
        "slotDTO": {
          "id": 3,
          "startTime": "09:30 AM",
          "endTime": "10:30 AM",
          "standardId": 1,
          "order": 1
        },
        "dayOfWeek": 2
      }
    },
    {
      "dailyUpdate": "Daily Update",
      "areTestsPosted": true,
      "areTestsShecduled": true,
      "areAssignmentsPosted": true,
      "areAssignemntsDue": true,
      "isExam": false,
      "examCourse": null,
      "examType": null,
      "isHoliday": false,
      "holidayName": null,
      "isLeave": false,
      "isEvent": false,
      "date": "22-03-2018",
      "courseName":"Science",
      "ttuDto": {
        "id": 4,
        "courseTeacherDTO": {
          "id": 4,
          "courseDTO": {
            "id": 4,
            "name": "Science"
          },
          "teacherDTO": {
            "id": 4,
            "name": "goldy"
          }
        },
        "slotDTO": {
          "id": 4,
          "startTime": "10:30 AM",
          "endTime": "11:30 AM",
          "standardId": 1,
          "order": 2
        },
        "dayOfWeek": 2
      }
    },
    {
      "dailyUpdate": "Daily Update",
      "areTestsPosted": true,
      "areTestsShecduled": true,
      "areAssignmentsPosted": true,
      "areAssignemntsDue": true,
      "isExam": false,
      "examCourse": null,
      "examType": null,
      "isHoliday": false,
      "holidayName": null,
      "isLeave": false,
      "isEvent": false,
      "date": "22-03-2018",
      "ttuDto": {
        "id": 3,
        "courseTeacherDTO": {
          "id": 3,
          "courseDTO": {
            "id": 3,
            "name": "Science"
          },
          "teacherDTO": {
            "id": 3,
            "name": "goldy"
          }
        },
        "slotDTO": {
          "id": 3,
          "startTime": "09:30 AM",
          "endTime": "10:30 AM",
          "standardId": 1,
          "order": 1
        },
        "dayOfWeek": 2
      }
    },
    {
      "dailyUpdate": "Daily Update",
      "areTestsPosted": true,
      "areTestsShecduled": true,
      "areAssignmentsPosted": true,
      "areAssignemntsDue": true,
      "isExam": false,
      "examCourse": null,
      "examType": null,
      "isHoliday": false,
      "holidayName": null,
      "isLeave": false,
      "isEvent": false,
      "date": "22-03-2018",
      "courseName":"Science",
      "ttuDto": {
        "id": 4,
        "courseTeacherDTO": {
          "id": 4,
          "courseDTO": {
            "id": 4,
            "name": "Science"
          },
          "teacherDTO": {
            "id": 4,
            "name": "goldy"
          }
        },
        "slotDTO": {
          "id": 4,
          "startTime": "10:30 AM",
          "endTime": "11:30 AM",
          "standardId": 1,
          "order": 2
        },
        "dayOfWeek": 2
      }
    },
    {
      "dailyUpdate": "Daily Update",
      "areTestsPosted": true,
      "areTestsShecduled": true,
      "areAssignmentsPosted": true,
      "areAssignemntsDue": true,
      "isExam": false,
      "examCourse": null,
      "examType": null,
      "isHoliday": false,
      "holidayName": null,
      "isLeave": false,
      "isEvent": false,
      "date": "23-03-2018",
      "ttuDto": {
        "id": 5,
        "courseTeacherDTO": {
          "id": 5,
          "courseDTO": {
            "id": 5,
            "name": "Science"
          },
          "teacherDTO": {
            "id": 5,
            "name": "goldy"
          }
        },
        "slotDTO": {
          "id": 5,
          "startTime": "09:30 AM",
          "endTime": "10:30 AM",
          "standardId": 1,
          "order": 1
        },
        "dayOfWeek": 3
      }
    },
    {
      "dailyUpdate": "Daily Update",
      "areTestsPosted": true,
      "areTestsShecduled": true,
      "areAssignmentsPosted": true,
      "areAssignemntsDue": true,
      "isExam": false,
      "examCourse": null,
      "examType": null,
      "isHoliday": false,
      "holidayName": null,
      "isLeave": false,
      "isEvent": false,
      "date": "23-03-2018",
      "ttuDto": {
        "id": 6,
        "courseTeacherDTO": {
          "id": 6,
          "courseDTO": {
            "id": 6,
            "name": "Science"
          },
          "teacherDTO": {
            "id": 6,
            "name": "goldy"
          }
        },
        "slotDTO": {
          "id": 6,
          "startTime": "10:30 AM",
          "endTime": "11:30 AM",
          "standardId": 1,
          "order": 2
        },
        "dayOfWeek": 3
      }
    },
    {
      "dailyUpdate": "Daily Update",
      "areTestsPosted": true,
      "areTestsShecduled": true,
      "areAssignmentsPosted": true,
      "areAssignemntsDue": true,
      "isExam": false,
      "examCourse": null,
      "examType": null,
      "isHoliday": false,
      "holidayName": null,
      "isLeave": false,
      "isEvent": false,
      "date": "24-03-2018",
      "ttuDto": {
        "id": 7,
        "courseTeacherDTO": {
          "id": 7,
          "courseDTO": {
            "id": 7,
            "name": "Science"
          },
          "teacherDTO": {
            "id": 7,
            "name": "goldy"
          }
        },
        "slotDTO": {
          "id": 7,
          "startTime": "09:30 AM",
          "endTime": "10:30 AM",
          "standardId": 1,
          "order": 1
        },
        "dayOfWeek": 4
      }
    },
    {
      "dailyUpdate": "Daily Update",
      "areTestsPosted": true,
      "areTestsShecduled": true,
      "areAssignmentsPosted": true,
      "areAssignemntsDue": true,
      "isExam": false,
      "examCourse": null,
      "examType": null,
      "isHoliday": false,
      "holidayName": null,
      "isLeave": false,
      "isEvent": false,
      "date": "24-03-2018",
      "ttuDto": {
        "id": 8,
        "courseTeacherDTO": {
          "id": 8,
          "courseDTO": {
            "id": 8,
            "name": "Science"
          },
          "teacherDTO": {
            "id": 8,
            "name": "goldy"
          }
        },
        "slotDTO": {
          "id": 8,
          "startTime": "10:30 AM",
          "endTime": "11:30 AM",
          "standardId": 1,
          "order": 2
        },
        "dayOfWeek": 4
      }
    },
    {
      "dailyUpdate": "Daily Update",
      "areTestsPosted": true,
      "areTestsShecduled": true,
      "areAssignmentsPosted": true,
      "areAssignemntsDue": true,
      "isExam": false,
      "examCourse": null,
      "examType": null,
      "isHoliday": false,
      "holidayName": null,
      "isLeave": false,
      "isEvent": false,
      "date": "25-03-2018",
      "ttuDto": {
        "id": 9,
        "courseTeacherDTO": {
          "id": 9,
          "courseDTO": {
            "id": 9,
            "name": "Science"
          },
          "teacherDTO": {
            "id": 9,
            "name": "goldy"
          }
        },
        "slotDTO": {
          "id": 9,
          "startTime": "09:30 AM",
          "endTime": "10:30 AM",
          "standardId": 1,
          "order": 1
        },
        "dayOfWeek": 5
      }
    },
    {
      "dailyUpdate": "Daily Update",
      "areTestsPosted": true,
      "areTestsShecduled": true,
      "areAssignmentsPosted": true,
      "areAssignemntsDue": true,
      "isExam": false,
      "examCourse": null,
      "examType": null,
      "isHoliday": false,
      "holidayName": null,
      "isLeave": false,
      "isEvent": false,
      "date": "25-03-2018",
      "ttuDto": {
        "id": 10,
        "courseTeacherDTO": {
          "id": 10,
          "courseDTO": {
            "id": 10,
            "name": "Science"
          },
          "teacherDTO": {
            "id": 10,
            "name": "goldy"
          }
        },
        "slotDTO": {
          "id": 10,
          "startTime": "10:30 AM",
          "endTime": "11:30 AM",
          "standardId": 1,
          "order": 2
        },
        "dayOfWeek": 5
      }
    },
    {
      "dailyUpdate": "Daily Update",
      "areTestsPosted": true,
      "areTestsShecduled": true,
      "areAssignmentsPosted": true,
      "areAssignemntsDue": true,
      "isExam": false,
      "examCourse": null,
      "examType": null,
      "isHoliday": false,
      "holidayName": null,
      "isLeave": false,
      "isEvent": false,
      "date": "26-03-2018",
      "ttuDto": {
        "id": 11,
        "courseTeacherDTO": {
          "id": 11,
          "courseDTO": {
            "id": 11,
            "name": "Science"
          },
          "teacherDTO": {
            "id": 11,
            "name": "goldy"
          }
        },
        "slotDTO": {
          "id": 11,
          "startTime": "09:30 AM",
          "endTime": "10:30 AM",
          "standardId": 1,
          "order": 1
        },
        "dayOfWeek": 6
      }
    },
    {
      "dailyUpdate": "Daily Update",
      "areTestsPosted": true,
      "areTestsShecduled": true,
      "areAssignmentsPosted": true,
      "areAssignemntsDue": true,
      "isExam": false,
      "examCourse": null,
      "examType": null,
      "isHoliday": false,
      "holidayName": null,
      "isLeave": false,
      "isEvent": false,
      "date": "26-03-2018",
      "ttuDto": {
        "id": 12,
        "courseTeacherDTO": {
          "id": 12,
          "courseDTO": {
            "id": 12,
            "name": "Science"
          },
          "teacherDTO": {
            "id": 12,
            "name": "goldy"
          }
        },
        "slotDTO": {
          "id": 12,
          "startTime": "10:30 AM",
          "endTime": "11:30 AM",
          "standardId": 1,
          "order": 2
        },
        "dayOfWeek": 6
      }
    },
    {
      "dailyUpdate": "Daily Update",
      "areTestsPosted": true,
      "areTestsShecduled": true,
      "areAssignmentsPosted": true,
      "areAssignemntsDue": true,
      "isExam": false,
      "examCourse": null,
      "examType": null,
      "isHoliday": false,
      "holidayName": null,
      "isLeave": false,
      "isEvent": false,
      "date": "27-03-2018",
      "ttuDto": {
        "id": 13,
        "courseTeacherDTO": {
          "id": 13,
          "courseDTO": {
            "id": 13,
            "name": "Science"
          },
          "teacherDTO": {
            "id": 13,
            "name": "goldy"
          }
        },
        "slotDTO": {
          "id": 13,
          "startTime": "09:30 AM",
          "endTime": "10:30 AM",
          "standardId": 1,
          "order": 1
        },
        "dayOfWeek": 7
      }
    },
    {
      "dailyUpdate": "Daily Update",
      "areTestsPosted": true,
      "areTestsShecduled": true,
      "areAssignmentsPosted": true,
      "areAssignemntsDue": true,
      "isExam": false,
      "examCourse": null,
      "examType": null,
      "isHoliday": false,
      "holidayName": null,
      "isLeave": false,
      "isEvent": false,
      "date": "27-03-2018",
      "ttuDto": {
        "id": 14,
        "courseTeacherDTO": {
          "id": 14,
          "courseDTO": {
            "id": 14,
            "name": "Science"
          },
          "teacherDTO": {
            "id": 14,
            "name": "goldy"
          }
        },
        "slotDTO": {
          "id": 14,
          "startTime": "10:30 AM",
          "endTime": "11:30 AM",
          "standardId": 1,
          "order": 2
        },
        "dayOfWeek": 7
      }
    }
  ];
  moment = moment;
  diaryDataList;
  dd;
  processedData = [];
  showST = false;
  lastDate;
  @ViewChild(Content) content: Content;

  constructor(public navCtrl: NavController,
              public modalCtrl : ModalController,
              public pds: ParentDiaryService) {
        this.diaryDataList = this.pds.getDiaryData().subscribe(
          (res) => {
            console.log(res);
            this.dd = res;
            //this.lastDate = res[res.length -1].date;
            console.log(this.lastDate);
            this.processedData = this.processData(this.dd);
            console.log(this.processedData);
          }, (error) => {
            console.log(error);
          }
        );

  }

  ionViewDidLoad() {

  }

  getDailyUpdateText(data) {
    for (const d of data.data) {
      if (d.type === 'DAILY_UPDATE') {
        return d.description;
      }
    }

    return 'No Update Posted.'
  }

  @HostListener('window:scroll', ['$event'])
  scrollHandler(event) {
    if (event.target.scrollTop/event.target.scrollHeight > 0.2) {
      this.showST = true;
    } else {
      this.showST = false;
    }
  }

  showAnnouncement() {
    let modalPage = this.modalCtrl.create(AnnouncementParent, {});
    modalPage.present();
    modalPage.onDidDismiss(() => {
      console.log("hello");
    })
  }

  doInfinite(event) {
    setTimeout(() => {console.log("hi");}, 500)
  }

  scrollToTop() {
    document.getElementById('sticky-wrapper-0').scrollIntoView();
    console.log(this.content.scrollHeight);
  }

  formatTime(time) {
    const splitTime = time.match(/.{1,2}/g);
    let hr = parseInt(splitTime[0]);
    let subHr = hr;
    if (hr > 12) {
      subHr = hr - 12;
    }

    return (hr >= 12 ? subHr + ":" + splitTime[1] + " PM" : subHr + ":" + splitTime[1] + " AM");
  }

  processData(data) {
    this.formatTime("0940");
    let pd = [];
    let index = 0;
    let subIndex = 0;
    let date = data[0].date;
    let pId = data[0].scd.gsd.id;
    pd.push({date: date, formattedDate: moment(date).format("dddd, Do MMMM YYYY"), diaryData: [{pId: pId, data: [data[0]]}]});
    for (let i = 1; i < data.length; i++) {
      if (date == data[i].date) {
        if (data[i].scd.gsd.id === pId) {
          pd[index].diaryData[subIndex].data.push(data[i]);
        } else {
          pd[index].diaryData.push({pId: data[i].scd.gsd.id, data: [data[i]]});
          pId = data[i].scd.gsd.id;
          subIndex++;
        }
      } else {
        subIndex = 0;
        pd.push({date: data[i].date, formattedDate: moment(data[i].date).format("dddd, Do MMMM YYYY"), diaryData: [{pId: data[i].scd.gsd.id, data: [data[i]]}]});
        date = data[i].date;
        pId = data[i].scd.gsd.id;
        index++;
      }
    }

    return pd;
  }

}
