import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // ← À IMPORTER
import { TaskList } from '../task-list/task-list';
import { ProjectDetail } from '../project-detail/project-detail';

@Component({
  selector: 'app-project-list',
  standalone: true,
  imports: [CommonModule, FormsModule, TaskList, ProjectDetail], // ← AJOUTER FormsModule
  templateUrl: './project-list.html',
  styleUrl: './project-list.css',
})
export class ProjectList {
  // Propriété pour le two-way binding (recherche)
  searchTerm: string = ''; // ← NOUVEAU
  
  // Propriété pour les détails du projet
  selectedProject: any = null;
  
  // Propriété existante pour les tâches
  selectedProjects: any[] = [];
  
  // Méthode pour mettre à jour selectedProject au clic
  showDetails(project: any) {
    this.selectedProject = project;
  }
  
  // Méthode pour fermer les détails
  closeDetails() {
    this.selectedProject = null;
  }
  
  // Méthodes existantes pour les tâches
  toggleTasks(project: any) {
    const index = this.selectedProjects.indexOf(project);
    if (index === -1) {
      this.selectedProjects.push(project);
    } else {
      this.selectedProjects.splice(index, 1);
    }
  }
  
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
    },
    {
      name: 'Projet 3',
      description: 'Description 3',
      status: 'En cours',
      tasks: [
        { title: 'Tâche 1', priority: 'Haute', status: 'En cours' },
        { title: 'Tâche 2', priority: 'Moyenne', status: 'En attente' }
      ]
    },
    {
      name: 'Application Mobile',
      description: 'Développement app mobile',
      status: 'En cours',
      tasks: [
        { title: 'Maquettage', priority: 'Haute', status: 'Terminé' },
        { title: 'Développement', priority: 'Haute', status: 'En cours' }
      ]
    },
    {
      name: 'Site Web',
      description: 'Refonte site corporate',
      status: 'Terminé',
      tasks: [
        { title: 'Design', priority: 'Moyenne', status: 'Terminé' },
        { title: 'Intégration', priority: 'Moyenne', status: 'Terminé' }
      ]
    }
  ];
  
  // NOUVEAU: Getter pour les projets filtrés
  get filteredProjects() {
    if (!this.searchTerm || this.searchTerm.trim() === '') {
      return this.projects; // Si pas de recherche, retourne tous les projets
    }
    
    const searchLower = this.searchTerm.toLowerCase().trim();
    
    return this.projects.filter(project => 
      project.name.toLowerCase().includes(searchLower) ||
      project.description.toLowerCase().includes(searchLower) ||
      project.status.toLowerCase().includes(searchLower)
    );
  }
}