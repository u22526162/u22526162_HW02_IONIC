import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthenticationService } from '../services/authentication.service';
import { ReactiveFormsModule } from '@angular/forms';
import { User } from '../models/user.model';
@Component({
  selector: 'app-sign-up',
  templateUrl: './sign-up.page.html',
  styleUrls: ['./sign-up.page.scss'],
  standalone: false,
})
export class SignUpPage implements OnInit {
  private fb = inject(FormBuilder);
  private auth = inject(AuthenticationService);
  private router = inject(Router);
  public registrationForm!: FormGroup;
  constructor() {}

  ngOnInit() {
    this.registrationForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });
  }

  async registration() {
    if (this.registrationForm.invalid) return;

    const user = {
      id: Date.now().toString(),
      name: this.registrationForm.value.name,
      email: this.registrationForm.value.email,
      password: this.registrationForm.value.password,
    };

    try {
      await this.auth.register(user);
      await this.auth.login(user.email, user.password);
      this.router.navigate(['/workout-list']);
    } catch (error) {
      console.error('Registration failed:', error);
    }
  }

}
