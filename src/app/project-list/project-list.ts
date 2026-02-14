import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskList } from '../task-list/task-list';

@Component({
  selector: 'app-project-list',
  standalone: true,
  imports: [CommonModule, TaskList],
  templateUrl: './project-list.html',
  styleUrl: './project-list.css',
})
export class ProjectList {
  // Changez cette ligne : tableau pour stocker PLUSIEURS projets
  selectedProjects: any[] = []; // ← Tableau au lieu d'un seul projet
  
  // Modifiez cette méthode
  toggleTasks(project: any) {
    const index = this.selectedProjects.indexOf(project);
    if (index === -1) {
      // Si le projet n'est PAS dans le tableau, on l'AJOUTE
      this.selectedProjects.push(project);
    } else {
      // Si le projet est DÉJÀ dans le tableau, on l'ENLÈVE
      this.selectedProjects.splice(index, 1);
    }
  }
  
  // Nouvelle méthode pour vérifier si un projet est sélectionné
  isSelected(project: any): boolean {
    return this.selectedProjects.includes(project);
  }

  projects = [
    {
      name: 'Projet 1', 
      description: 'Description 1', 
      status: 'En cours', 
      tasks: [
        { title: 'Tâche 1', priority: 'Haute', status: 'En attente' },
        { title: 'Tâche 2', priority: 'Moyenne', status: 'En cours' }
      ]
    },
    {
      name: 'Projet 2',
      description: 'Description 2',
      status: 'Terminé',
      tasks: [
        { title: 'Tâche 1', priority: 'Basse', status: 'Terminé' }
      ]
    }
  ];
}