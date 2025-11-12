import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-navbar',
  standalone: false,
  
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent implements OnInit{

  displayName: string | null = null;

  constructor(private auth: AuthService, private router:Router) {}

  ngOnInit(): void {
    // Subscribe to user changes
    this.auth.getUserObservable().subscribe((user) => {
      this.displayName = user?.displayName ?? null;
    });
  }

  logout(){
    localStorage.clear();
    this.auth.signOut()
    .then(()=>{alert("logged out")})
    .catch((err)=>{alert(err)});
    this.router.navigate(['/']);
  }

}
