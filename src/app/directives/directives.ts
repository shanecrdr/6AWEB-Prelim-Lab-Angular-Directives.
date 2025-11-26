import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-directives',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './directives.html',
  styleUrls: ['./directives.css']
})
export class Directives {
  // Notes and paragraph visibility
  isStaticNoteVisible = false;
  isNoteVisible = true;
  isParagraphVisible = true;

  // Month handling
  monthNameStatic = 'Mar';
  monthNameDynamic = 'Mar';

  // City selection
  cityList: string[] = ['Angeles', 'San Fernando', 'Mabalacat', 'Tarlac', 'Bataan'];
  selectedCity: string = '';

  // Student data
  studentList = [
    { stud_name: 'D Esquivel', course: 'Web Development', isActive: true },
    { stud_name: 'J Dizon', course: 'Network Administration', isActive: false },
    { stud_name: 'F Alejandro', course: 'Systems Development', isActive: true },
    { stud_name: 'J David', course: 'CyberSecurity', isActive: false },
    { stud_name: 'C Quintana', course: 'Web Development', isActive: true }
  ];

  // Methods
  showNote() {
    this.isNoteVisible = true;
  }

  hideNote() {
    this.isNoteVisible = false;
  }

  toggleNote() {
    this.isParagraphVisible = !this.isParagraphVisible;
  }

  selectCity(city: string) {
    this.selectedCity = city;
 
  }
  
}
