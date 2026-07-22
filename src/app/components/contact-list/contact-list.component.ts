import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ContactsService } from 'src/app/Services/contacts.service';

@Component({
  selector: 'app-contact-list',
  templateUrl: './contact-list.component.html',
  styleUrls: ['./contact-list.component.scss']
})
export class ContactListComponent {


  contacts: any[] = [];
    allContacts: any[] = [];
constructor(private contactService: ContactsService) {}

ngOnInit(): void {
  this.contactService.getContacts().subscribe((data) => {
    this.contacts = data;
    this.allContacts = data;
  });

    this.contactService.searchText$.subscribe(text => {
      this.filterContacts(text);
    });
}

selectContact(contact: any) {
  this.contactService.setSelectedContact(contact.id);
  this.contactService.showContactDetail();

}


  filterContacts(search: string) {

    search = search.toLowerCase().trim();

    this.contacts = this.allContacts.filter(contact =>

      contact.name.toLowerCase().includes(search) ||

     

      contact.job.toLowerCase().includes(search) ||

      contact.email.toLowerCase().includes(search) ||

      contact.phone.toLowerCase().includes(search)

    );

  }
// contacts = [
//   {
//     image: 'assets/images/images2.jpg',
//     name: 'John Doe',
//     job: 'UI/UX Designer'
//   },
//   {
//     image: 'assets/images/images1.jpg',
//     name: 'Ali Khan',
//     job: 'Angular Developer'
//   },
//   {
//     image: 'assets/images/images2.jpg',
//     name: 'Farhan',
//     job: 'Software Engineer'
//   }
// ];


}
