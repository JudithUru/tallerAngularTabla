import { Component, OnInit } from '@angular/core';

import { ContactRow } from '../contact-row/contact-row';
import { Recursos, Contact } from '../../servicios/recursos';
import { HttpClientModule } from '@angular/common/http';

import { JsonPipe } from '@angular/common'; 

@Component({
  selector: 'app-contact-list',
  standalone: true,
  imports: [ContactRow, HttpClientModule],
  templateUrl: './contact-list.html',
  styleUrl: './contact-list.css'
})
// export class ContactList {

// }


// @Component({

//   selector: 'app-contact-list',
//   standalone: true,
//   imports: [ContactRow,],
//   templateUrl: './contact-list.html'

// })

export class ContactList { //todo
  contacts: Contact[] = [];

  constructor(private recursosService: Recursos) {}

  ngOnInit(): void {
    this.recursosService.getContacts().subscribe({
      next: (data) => {
        console.log('📦 Datos recibidos del JSON:', data);
        this.contacts = data
      },
      error: (err) => console.error('Error al cargar los contactos', err)
    });
  }
}



// export interface Contact{
//   id: number;
//   name: string;
//   email: string
// }
