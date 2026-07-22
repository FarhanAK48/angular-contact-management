import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ContactsService } from 'src/app/Services/contacts.service';

@Component({
  selector: 'app-contact-details',
  templateUrl: './contact-details.component.html',
  styleUrls: ['./contact-details.component.scss']
})
export class ContactDetailsComponent {
constructor(private contactService: ContactsService) {}

contact: any;

goBack() {
  this.contactService.showContactList();
}
ngOnInit() {

  this.contactService.selectedContactId$
    .subscribe((id:any) => {

      this.contactService.getContactDetail(id)
        .subscribe((res:any) => {

          this.contact = res;

        });

    });
}
}