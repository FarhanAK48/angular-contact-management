import { Component, Output,EventEmitter } from '@angular/core';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent {

 

  searchText = '';

  onSearch(value: string) {
    this.searchText = value;
  }

//   @Output() contactSelected = new EventEmitter<any>();

// selectContact(contact: any) {
//   this.contactSelected.emit(contact);
// }


}
