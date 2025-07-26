import { CommonModule } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { Router } from '@angular/router';
import { Login, Register } from '../models/classes/auth-form';
import { AuthService } from '../services/auth.service';
import { ChatService } from '../services/chat.service';
import { environment } from '../../environments/environment';

declare const google: any;
// declare const gapi: any;

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    MatInputModule,
    MatButtonModule,
    MatFormFieldModule,
    MatCardModule,
    MatIconModule,
    ReactiveFormsModule
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  isLoginPage: boolean = true;
  loginData: Login = new Login();
  registerData: Register = new Register();
  loginForm: FormGroup;
  registerForm: FormGroup;

  hide = signal(true);
  authService: AuthService = inject(AuthService);
  chatService: ChatService = inject(ChatService);
  router = inject(Router);

  constructor(private fb: FormBuilder) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.nullValidator]],
      password: ['', [Validators.required, Validators.minLength(5)]]
    });

    this.registerForm = this.fb.group({
      firstName: ['', [Validators.required, Validators.nullValidator]],
      lastName: ['', [Validators.required, Validators.nullValidator]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(5)]]
    });
  }

  // handleCredentialResponse = (response: any) => {
  //   console.log('Google Sign-In Response:', response);
  // };

  // handleCredentialResponse(callback: (response: any) => void) {
  //   return (response: any) => {
  //     console.log('Google Sign-In Response:', response);
  //     callback(response);
  //   };
  // }  

  ngOnInit(): void {
    this.initializeGoogleSignIn();
  }

  // initializeGoogleSignIn() {
  //   google.accounts.id.initialize({
  //     client_id: environment.CLIENT_ID,
  //     callback: (response: any) => this.handleResponse(response),
  //     auto_select: false
  //   });
  // }

  initializeGoogleSignIn() {
    if (typeof google !== 'undefined') {
      console.log(environment.CLIENT_ID , "environment.CLIENT_ID");
      
      google.accounts.id.initialize({
        client_id: environment.CLIENT_ID,
        callback: this.handleResponse.bind(this),
        auto_select: true
      });
      google.accounts.id.renderButton(
        document.getElementById('googleSignInButton'),
        { size: 'large', width: 230 }
      );
    } else {
      console.error('Google API not loaded yet');
    }
  }

  signInWithGoogle() {
    google.accounts.id.prompt();
  }

  // ngOnInit() {
  //   // Load the Google API library
  //   const script = document.createElement('script');
  //   script.src = 'https://apis.google.com/js/platform.js';
  //   script.async = true;
  //   script.defer = true;
  //   document.head.appendChild(script);

  //   script.onload = () => {
  //     // Initialize the Google Auth2 API
  //     gapi.load('auth2', () => {
  //       gapi.auth2.init({
  //         client_id: 'YOUR_CLIENT_ID.apps.googleusercontent.com'
  //       });
  //     });
  //   };
  // }

  // // Handle successful sign-in
  // onSignIn(googleUser: any) {
  //   const profile = googleUser.getBasicProfile();
  //   console.log('Signed in as: ' + profile.getName());
  //   console.log('Email: ' + profile.getEmail());
  //   console.log('ID: ' + profile.getId());
  // }
  
  handleResponse(response: any) {
    console.log('Google Auth Response:', response);
    this.authService.loginWithGoogle(response.credential).subscribe((res: any) => {
      console.log('JWT Token:', res.token);
      localStorage.setItem('token', res.token);
    });
  }

  onSubmit() {
    if (this.isLoginPage && this.loginForm.valid){
      this.loginData.email = this.loginForm.get('email')?.value;
      this.loginData.password = this.loginForm.get('password')?.value;
      this.login();
    }
    else if (!this.isLoginPage && this.registerForm.valid){
      this.registerData.firstName = this.registerForm.get('firstName')?.value;
      this.registerData.lastName = this.registerForm.get('lastName')?.value;
      this.registerData.email = this.registerForm.get('email')?.value;
      this.registerData.password = this.registerForm.get('password')?.value;
      this.register();
    }
  }

  login() {
    this.authService.login(this.loginData).subscribe((response) => {
      this.chatService.startConnection(response.token);
      this.router.navigateByUrl('home');
    });
  }

  register() {
    this.authService.register(this.registerData).subscribe((response) => {
      console.log(response);
      
      if (response){
        this.loginData.email = this.registerData.email;
        this.loginData.password = this.registerData.password;
        this.login();
      }
    });
  }

  clickEvent(event: MouseEvent) {
    this.hide.set(!this.hide());
    event.stopPropagation();
  }
}
