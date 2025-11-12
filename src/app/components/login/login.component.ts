import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { UserService } from '../../services/user.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  email: string = "";
  pass: string = "";

  constructor(private auth: AuthService, private user: UserService, private router:Router) {}

  loginEmail() {
    // Basic validation
    if (!this.email || !this.pass) {
      alert('Please enter both email and password.');
      return;
    }

    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailPattern.test(this.email)) {
      alert('Please enter a valid email address.');
      return;
    }

    this.auth.emailSignUp(this.email, this.pass)
      .then((cred) => {
        if (cred.user) {
          const userData = {
            uid: cred.user.uid,
            email: cred.user.email ?? '',
            name: cred.user.displayName ?? 'Anonymous',
            isAdmin: false,
            photoUrl: cred.user.photoURL ?? ''
          };

          this.user.saveUser(userData).then(() => {
            alert('User data saved!');
          });
        }
      })
      .catch((err) => {
        // Handle Firebase auth errors
        if (err.code === 'auth/user-not-found') {
          alert('User not found. Please check your email or sign up.');
        } else if (err.code === 'auth/wrong-password') {
          alert('Incorrect password. Please try again.');
        } else if (err.code === 'auth/invalid-email') {
          alert('Invalid email address. Please check your input.');
        } else {
          alert(`Error: ${err.message}`);
        }
      });
  }

  loginGoogle() {
    this.auth.googleSignIn()
      .then((cred) => {
        if (cred.user) {
          // Save user to database
          const user = {
            uid: cred.user.uid,
            email: cred.user.email ?? '',
            name: cred.user.displayName ?? 'Anonymous',
            isAdmin: false, // Default value, adjust based on your app's logic
            photoUrl: cred.user.photoURL ?? '',
          };
          this.user.saveUser(user).then(() => {
            alert('User data saved');
            const returnUrl = localStorage.getItem("returnUrl") ?? "";
            this.router.navigateByUrl(returnUrl);
          });
        }
        alert('Logged in with Google');
      })
      .catch((err) => {
        alert(err);
      });
  }
}
