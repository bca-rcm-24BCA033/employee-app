import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-employee',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './employee.html',
  styleUrls: ['./employee.css']
})

export class Employee {

  employees: any[] = [];

  emp = {
    id: '',
    name: '',
    department: ''
  };

  addEmployee() {

    this.employees.push({...this.emp});

    this.emp = {
      id: '',
      name: '',
      department: ''
    };
  }

}