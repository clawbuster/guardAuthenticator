import { Injectable, OnInit } from '@angular/core';
import { Database, ref, set, get, update, remove } from '@angular/fire/database';
import { User } from '../models/User.model'; // Adjust path as necessary

import { of as observableOf, Observable } from 'rxjs';
import { switchMap, map, catchError } from 'rxjs/operators';
import { Auth, authState } from '@angular/fire/auth';

@Injectable({
  providedIn: 'root',
})
export class UserService implements OnInit {
  
  private dbRef:any;
  isAdmin$: Observable<boolean>;

  constructor(private database: Database, private auth:Auth) {
    this.isAdmin$ = authState(this.auth).pipe(
      switchMap((user) => {
        if (!user) {
          // No user logged in, return false
          return observableOf(false);
        }
        const userRef = ref(this.database, `users/${user.uid}`);
        return get(userRef).then((snapshot) => {
          if (snapshot.exists()) {
            const userData = snapshot.val();
            return userData.isAdmin ?? false; // Check if the isAdmin property exists and return it
          }
          return false; // Default to false if no data found
        }).catch(() => {
          return false; // Handle errors gracefully
        });
      }),
      catchError(() => observableOf(false)) // Catch any errors in the pipeline
    );
  }

  ngOnInit(): void {
    this.dbRef = ref(this.database);
  }

  /**
   * Save and update existing user data to the database
   * @param user User object to save
   */
  async saveUser(user: User): Promise<void> {
    const userRef = ref(this.database, `users/${user.uid}`);
    await set(userRef, user);
    console.log('User saved successfully');
  }

  /**
   * Get user data from the database
   * @param uid User ID to fetch data for
   */
  async getUser(uid: string): Promise<User | null> {
    const userRef = ref(this.database, `users/${uid}`);
    const snapshot = await get(userRef);

    if (snapshot.exists()) {
      return snapshot.val() as User;
    } else {
      console.log('User not found');
      return null;
    }
  }

  /**
   * Update user data in the database
   * @param uid User ID to update
   * @param updates Partial user data to update
   */
  async updateUser(uid: string, updates: Partial<User>): Promise<void> {
    const userRef = ref(this.database, `users/${uid}`);
    await update(userRef, updates);
    console.log('User updated successfully');
  }

  /**
   * Delete user data from the database
   * @param uid User ID to delete
   */
  async deleteUser(uid: string): Promise<void> {
    const userRef = ref(this.database, `users/${uid}`);
    await remove(userRef);
    console.log('User deleted successfully');
  }
}
