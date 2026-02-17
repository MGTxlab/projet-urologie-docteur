import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import * as AOS from 'aos'; // Syntaxe corrigée pour TypeScript

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {
  title = 'Clinic Frontend';

  ngOnInit() {
    // On attend un tout petit peu (100ms) que le HTML soit injecté
    // pour que AOS trouve bien les attributs [data-aos]
    setTimeout(() => {
      AOS.init({
        duration: 1000,
        easing: 'ease-in-out',
        once: true,
        mirror: false,
        // startEvent: 'DOMContentLoaded', // Optionnel : force le démarrage
      });
      
      // On force un rafraîchissement des positions
      AOS.refresh();
    }, 100);
  }
}