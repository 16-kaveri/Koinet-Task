import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Landservice } from '../../services/landservice';

@Component({
  selector: 'app-landingcomponent',
  standalone: false,
  templateUrl: './landingcomponent.html',
  styleUrl: './landingcomponent.css',
})
export class Landingcomponent {

  leadForm!: FormGroup;
loading = false;
successMessage = '';


constructor(private fb: FormBuilder, private service: Landservice) {}

ngOnInit() {
  this.leadForm = this.fb.group({
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    companyName: ['', Validators.required],
    workEmail: ['', [Validators.required, Validators.email]],
    jobTitle: ['', Validators.required],
    employees: ['', Validators.required],
    country: ['', Validators.required],
    consent: [false, Validators.requiredTrue]
  });
}

submitForm() {

  if (this.leadForm.invalid) {
    this.leadForm.markAllAsTouched();
    return;
  }

  this.loading = true;

  this.service.submitLead(this.leadForm.value)
    .subscribe({
      next: (res) => {
        console.log("Success:", res);

        this.loading = false;

        this.successMessage = "✅ Thank you! Your guide is ready.";

        this.leadForm.reset();

        // Optional auto download
        setTimeout(() => {
          window.open('/assets/retail-guide.pdf', '_blank');
        }, 1000);
      },
      error: (err) => {
        console.log("Error:", err);
        this.loading = false;
        alert("Something went wrong!");
      }
    });
}

scrollToForm() {
  const element = document.getElementById('leadForm');
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
}

}
