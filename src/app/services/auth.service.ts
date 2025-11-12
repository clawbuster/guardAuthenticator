import { Injectable } from '@angular/core';
import { Auth, signInWithPopup, GoogleAuthProvider, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, authState } from '@angular/fire/auth';
import { User } from 'firebase/auth';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  
  

  private userSubject: BehaviorSubject<User | null> = new BehaviorSubject<User | null>(null);
  user$: Observable<User | null> = this.userSubject.asObservable();

  constructor(private auth: Auth) {
    // Listen for authentication state changes
    this.auth.onAuthStateChanged((user) => {
      this.userSubject.next(user);
    });
  }

  getAuthState(): Observable<User | null> {
    return authState(this.auth);
  }

  // Sign in with Google
  async googleSignIn() {
    const provider = new GoogleAuthProvider();
    return await signInWithPopup(this.auth, provider);
  }

  // Sign in with email and password
  async emailSignIn(email: string, password: string) {
    return await signInWithEmailAndPassword(this.auth, email, password);
  }

  // Sign up with email and password
  async emailSignUp(email: string, password: string) {
    return await createUserWithEmailAndPassword(this.auth, email, password);
  }

  // Sign out
  signOut() {
    return signOut(this.auth);
  }

  // Get currently signed-in user
  getCurrentUser(): User | null {
    return this.auth.currentUser;
  }

  getUserObservable(): Observable<User | null> {
    return this.user$;
  }


}
