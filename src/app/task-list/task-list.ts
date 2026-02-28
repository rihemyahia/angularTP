import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PriorityColorPipe } from '../pipes/priority-color-pipe'; // ← IMPORTER LE PIPE

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, PriorityColorPipe], // ← AJOUTER LE PIPE AUX IMPORTS
  templateUrl: './task-list.html',
  styleUrl: './task-list.css',
})
export class TaskList {
  @Input() tasks: any[] = [];
  
  // Méthode existante pour la date
  getFormattedDate(): string {
    const date = new Date();
    return date.toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }
  
  // Méthode pour obtenir les classes CSS selon le statut
  getTaskStatusClass(status: string): string {
    switch(status) {
      case 'En cours':
        return 'task-in-progress';
      case 'Terminé':
        return 'task-completed';
      case 'En attente':
        return 'task-pending';
      default:
        return 'task-default';
    }
  }
  // Alternative: retourner un objet pour ngClass
  getTaskClasses(status: string) {
    return {
      'task-in-progress': status === 'En cours',
      'task-completed': status === 'Terminé',
      'task-pending': status === 'En attente',
      'border-l-4': true,
      'shadow-sm': true,
      'transition-all': true,
      'duration-200': true
    };
  }
}