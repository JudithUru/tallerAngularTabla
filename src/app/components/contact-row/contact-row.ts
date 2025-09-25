import { Component } from '@angular/core';

import {Input} from '@angular/core';

import {Contact} from '../contact-list/contact-list';

// @Component({
//   selector: 'app-contact-row',
//   imports: [],
//   templateUrl: './contact-row.html',
//   styleUrl: './contact-row.css'
// })

@Component({
  selector: 'tr[app-contact-row]',
  standalone: true,
  template:
  `
    <td>{{contact.id}}</td>
    <td>{{contact.name}}</td>
    <td>{{contact.email}}</td>
  `
})

export class ContactRow {

  @Input({required:true}) contact!: Contact;
}
