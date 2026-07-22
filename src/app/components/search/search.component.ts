

import { Component, EventEmitter, Output } from '@angular/core';
import { ContactsService } from 'src/app/Services/contacts.service';

@Component({
  selector: 'app-search',
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.scss']
})
export class SearchComponent {


  constructor(private contactService: ContactsService) {}

 search(event: Event) {

  const value = (event.target as HTMLInputElement).value;

  console.log(value);

  this.contactService.setSearch(value);

}
}