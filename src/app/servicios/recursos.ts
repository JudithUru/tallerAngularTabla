import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';


export interface Contact {
  id: number;
  name: string;
  email: string;
}

@Injectable({
  providedIn: 'root'
})


export class Recursos {

  private apiUrl = 'https://raw.githubusercontent.com/JudithUru/tallerAngularTabla/datos/json/datos.json';

  constructor(private http: HttpClient) { }

  getContacts(): Observable<Contact[]> {
    return this.http.get<Contact[]>(this.apiUrl);
  }

}