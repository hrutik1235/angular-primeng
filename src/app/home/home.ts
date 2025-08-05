import { Component } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { SelectModule } from 'primeng/select';
import { Message } from 'primeng/message';

import { InputTextModule } from 'primeng/inputtext';

interface City {
  name: string;
  code: string;
}

@Component({
  selector: 'app-home',
  imports: [
    ReactiveFormsModule,

    ButtonModule,
    SelectModule,
    FormsModule,
    Message,
    InputTextModule,
  ],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  cities: City[] | undefined;
  value: string = '';

  selectedCity: City | undefined;
  user = {
    username: '',
    email: '',
  };

  ngOnInit() {
    this.cities = [
      { name: 'New York', code: 'NY' },
      { name: 'Rome', code: 'RM' },
      { name: 'London', code: 'LDN' },
      { name: 'Istanbul', code: 'IST' },
      { name: 'Paris', code: 'PRS' },
    ];
  }

  onSubmit(form: any) {
    if (form.valid) {
      // this.messageService.add({
      //   severity: 'success',
      //   summary: 'Success',
      //   detail: 'Form Submitted',
      //   life: 3000,
      // });
      // form.resetForm();
      console.log(form.value);
    }
  }
  toggleDarkMode() {
    const element = document.querySelector('html');
    if (element) {
      element.classList.toggle('my-app-dark');
    }
  }
}
