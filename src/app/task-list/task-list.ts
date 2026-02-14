import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './task-list.html',
  styleUrl: './task-list.css'
})
export class TaskList {
  @Input() tasks: { title: string; priority: string; status: string; }[] = [];

  getPriorityClass(priority: string): string {
    switch(priority) {
      case 'Haute':
        return 'border-red-500 bg-red-50';
      case 'Moyenne':
        return 'border-yellow-500 bg-yellow-50';
      case 'Basse':
        return 'border-green-500 bg-green-50';
      default:
        return 'border-gray-500 bg-gray-50';
    }
  }

  getStatusClass(status: string): string {
    switch(status) {
      case 'En cours':
        return 'bg-blue-100 text-blue-800';
      case 'Terminé':
        return 'bg-green-100 text-green-800';
      case 'En attente':
        return 'bg-orange-100 text-orange-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  }
}