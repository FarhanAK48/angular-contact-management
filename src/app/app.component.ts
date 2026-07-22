import { Component } from '@angular/core';
import { ContactsService } from './Services/contacts.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {

  isContactSelected$ = this.contactService.isContactSelected$;

constructor(private contactService: ContactsService) {} 
  title = 'codingExercise';

}
