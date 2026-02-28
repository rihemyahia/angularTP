import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HighlightStatusDirective } from '../directives/highlight-status';
import { PriorityColorPipe } from '../pipes/priority-color-pipe'; // ← IMPORTER LE PIPE
@Component({
  selector: 'app-project-detail',
  standalone: true,
  imports: [CommonModule,PriorityColorPipe,HighlightStatusDirective  ],
  templateUrl: './project-detail.html',
  styleUrl: './project-detail.css',
})
export class ProjectDetail {
  @Input() project: any = null;
  
  // Méthode pour calculer le pourcentage de progression
  getProgress(): number {
    if (!this.project?.tasks || this.project.tasks.length === 0) {
      return 0;
    }
    
    const completedTasks = this.project.tasks.filter((t: any) => t.status === 'Terminé').length;
    const totalTasks = this.project.tasks.length;
    
    return Math.round((completedTasks / totalTasks) * 100);
  }
  
  // Méthode pour obtenir la couleur de la barre selon le pourcentage
  getProgressColor(): string {
    const progress = this.getProgress();
    if (progress < 30) return 'bg-red-500';
    if (progress < 70) return 'bg-yellow-500';
    return 'bg-green-500';
  }
  
  // Méthode pour obtenir le texte de statut
  getProgressStatus(): string {
    const progress = this.getProgress();
    if (progress === 0) return 'Non commencé';
    if (progress === 100) return 'Terminé';
    if (progress < 30) return 'Début';
    if (progress < 70) return 'En cours';
    return 'Presque fini';
  }
  
  // Méthode pour formater les dates
  getFormattedDate(): string {
    return new Date().toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }
  
  // Méthode pour compter les tâches complétées
  getCompletedTasksCount(): number {
    if (!this.project?.tasks) return 0;
    return this.project.tasks.filter((t: any) => t.status === 'Terminé').length;
  }
  
  // Méthode pour le nombre total de tâches
  getTotalTasksCount(): number {
    return this.project?.tasks?.length || 0;
  }
  
  // TrackBy pour améliorer les performances
  trackByTask(index: number, task: any): any {
    return task.title || index;
  }
  
  // Générer un ID de projet
  getProjectId(): string {
    if (!this.project) return '';
    return `${this.project.name.toLowerCase().replace(/\s+/g, '-')}-${Date.now()}`;
  }
}