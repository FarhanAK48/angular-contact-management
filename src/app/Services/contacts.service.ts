import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs'; @Injectable({
  providedIn: 'root'
})
export class ContactsService {

  constructor() { }
  private searchText = new BehaviorSubject<string>('');

  searchText$ = this.searchText.asObservable();

  private isContactSelectedSource = new BehaviorSubject<boolean>(false);
isContactSelected$ = this.isContactSelectedSource.asObservable();

showContactDetail() {
  this.isContactSelectedSource.next(true);
}

showContactList() {
  this.isContactSelectedSource.next(false);
}

  setSearch(text: string) {
    this.searchText.next(text);
  }

  getContacts(): Observable<any[]> {

    const contacts = [
      {
        id: 1,
        image: 'assets/images/images1.jpg',
        name: 'John',
        lastName: 'Doe',
        job: 'UI/UX Designer',
        phone: '03248475757',   email:'dumy1@gmail.com',
        isOnline: true
      },
      {
        id: 2,
        image: 'assets/images/images2.jpg',
        name: 'Emily',
        lastName: 'Johnson',
        job: 'Software Engineer',
        phone: '03248475757',   email:'dumy2@gmail.com',
        isOnline: false

      },
      {
        id: 3,
        image: 'assets/images/images1.jpg',
        name: 'Michael',
        lastName: 'Williams',
        job: 'Project Manager', phone: '03248475757',   email:'dumy10@gmail.com',
        isOnline: true

      },
      {
        id: 4,
        image: 'assets/images/images1.jpg',
        name: 'Sarah',
        lastName: 'Brown',
        job: 'Frontend Developer', phone: '03248475757',   email:'dumy10@gmail.com',
        isOnline: false

      },
      {
        id: 5,
        image: 'assets/images/images2.jpg',
        name: 'David',
        lastName: 'Wilson',
        job: 'Backend Developer', phone: '03248475757',   email:'dumy10@gmail.com',
        isOnline: true

      },
      {
        id: 6,
        image: 'assets/images/images1.jpg',
        name: 'Sophia',
        lastName: 'Miller',
        job: 'HR Manager', phone: '03248475757',   email:'dumy10@gmail.com',
        isOnline: false

      },
      {
        id: 7,
        image: 'assets/images/images1.jpg',
        name: 'James',
        lastName: 'Taylor',
        job: 'QA Engineer', phone: '03248475757',   email:'dumy10@gmail.com',
        isOnline: false

      },
      {
        id: 8,
        image: 'assets/images/images2.jpg',
        name: 'Olivia',
        lastName: 'Anderson',
        job: 'Business Analyst', phone: '03248475757',   email:'dumy10@gmail.com',
        isOnline: true

      },
      {
        id: 9,
        image: 'assets/images/images1.jpg',
        name: 'Daniel',
        lastName: 'Thomas',
        job: 'DevOps Engineer', phone: '03248475757',   email:'dumy10@gmail.com',
        isOnline: false

      },
      {
        id: 10,
        image: 'assets/images/images2.jpg',
        name: 'Emma',
        lastName: 'Jackson',
        job: 'Product Manager', phone: '03248475757',
        email:'dumy10@gmail.com',
        isOnline: true
      }
    ];

    return of(contacts);
  }

  private contactsDetail = [
    {
      id: 1,
      image: 'assets/images/images1.jpg',
      name: 'John',
      lastName: 'Doe',
      job: 'UI/UX Designer',
      bio: 'Passionate UI/UX Designer with over 5 years of experience designing intuitive and responsive applications.',
      emails: [
        'john.doe@gmail.com',
        'john.doe@company.com'
      ],
      phones: [
        '+92 300 1111111',
        '+92 321 1111111'
      ],
      meeting: 'Google Meet',
      dial: 'j.mily.johnson@company.com'

    },
    {
      id: 2,
      image: 'assets/images/images2.jpg',
      name: 'Emily',
      lastName: 'Johnson',
      job: 'Software Engineer',
      bio: 'Experienced Software Engineer specializing in Angular and .NET applications.',
      emails: [
        'emily@gmail.com',
        'emily.johnson@company.com'
      ],
      phones: [
        '+92 300 2222222',
        '+92 321 2222222'
      ],
      meeting: 'Microsoft Teams',
      dial: 'j.mily.johnson@company.com'

    },
    {
      id: 3,
      image: 'assets/images/images1.jpg',
      name: 'Michael',
      lastName: 'Williams',
      job: 'Project Manager',
      bio: 'Project Manager with expertise in Agile methodologies and cross-functional team leadership.',
      emails: [
        'michael@gmail.com',
        'm.williams@company.com'
      ],
      phones: [
        '+92 300 3333333',
        '+92 321 3333333'
      ],
      meeting: 'Zoom',
      dial: 'j.mily.johnson@company.com'
    },
    {
      id: 4,
      image: 'assets/images/images1.jpg',
      name: 'Sarah',
      lastName: 'Brown',
      job: 'Frontend Developer',
      bio: 'Frontend Developer passionate about Angular, TypeScript and responsive UI development.',
      emails: [
        'sarah@gmail.com',
        's.brown@company.com'
      ],
      phones: [
        '+92 300 4444444',
        '+92 321 4444444'
      ],
      meeting: 'Google Meet',
      dial: 'j.mily.johnson@company.com'
    },
    {
      id: 5,
      image: 'assets/images/images2.jpg',
      name: 'David',
      lastName: 'Wilson',
      job: 'Backend Developer',
      bio: 'Backend Developer specializing in Node.js, Express.js and RESTful APIs.',
      emails: [
        'david@gmail.com',
        'd.wilson@company.com'
      ],
      phones: [
        '+92 300 5555555',
        '+92 321 5555555'
      ],
      meeting: 'Zoom',
      dial: 'j.mily.johnson@company.com'
    },
    {
      id: 6,
      image: 'assets/images/images1.jpg',
      name: 'Sophia',
      lastName: 'Miller',
      job: 'HR Manager',
      bio: 'HR Manager focused on recruitment, employee engagement and talent development.',
      emails: [
        'sophia@gmail.com',
        's.miller@company.com'
      ],
      phones: [
        '+92 300 6666666',
        '+92 321 6666666'
      ],
      meeting: 'Microsoft Teams',
      dial: 'j.mily.johnson@company.com'
    },
    {
      id: 7,
      image: 'assets/images/images1.jpg',
      name: 'James',
      lastName: 'Taylor',
      job: 'QA Engineer',
      bio: 'QA Engineer experienced in manual and automation testing using Selenium and Cypress.',
      emails: [
        'james@gmail.com',
        'j.taylor@company.com'
      ],
      phones: [
        '+92 300 7777777',
        '+92 321 7777777'
      ],
      meeting: 'Google Meet',
      dial: 'j.mily.johnson@company.com'
    },
    {
      id: 8,
      image: 'assets/images/images2.jpg',
      name: 'Olivia',
      lastName: 'Anderson',
      job: 'Business Analyst',
      bio: 'Business Analyst skilled in gathering requirements and improving business processes.',
      emails: [
        'olivia@gmail.com',
        'o.anderson@company.com'
      ],
      phones: [
        '+92 300 8888888',
        '+92 321 8888888'
      ],
      meeting: 'Zoom',
      dial: 'j.mily.johnson@company.com'
    },
    {
      id: 9,
      image: 'assets/images/images1.jpg',
      name: 'Daniel',
      lastName: 'Thomas',
      job: 'DevOps Engineer',
      bio: 'DevOps Engineer with expertise in Docker, Kubernetes, AWS and CI/CD pipelines.',
      emails: [
        'daniel@gmail.com',
        'd.thomas@company.com'
      ],
      phones: [
        '+92 300 9999999',
        '+92 321 9999999'
      ],
      meeting: 'Microsoft Teams',
      dial: 'j.mily.johnson@company.com'
    },
    {
      id: 10,
      image: 'assets/images/images2.jpg',
      name: 'Emma',
      lastName: 'Jackson',
      job: 'Product Manager',
      bio: 'Product Manager leading product strategy and Agile software development teams.',
      emails: [
        'emma@gmail.com',
        'e.jackson@company.com'
      ],
      phones: [
        '+92 300 1010101',
        '+92 321 1010101'
      ],
      meeting: 'Google Meet',
      dial: 'j.mily.johnson@company.com'
    }
  ];


  private selectedContactId = new BehaviorSubject<number>(1);

  selectedContactId$ = this.selectedContactId.asObservable();

  setSelectedContact(id: number) {
    this.selectedContactId.next(id);
  }

  getContactDetail(id: number): Observable<any> {

    const contact = this.contactsDetail.find(c => c.id === id);

    return of(contact);

  }
}
