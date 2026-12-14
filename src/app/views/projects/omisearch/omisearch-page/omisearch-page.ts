import { Component, inject } from '@angular/core';
import { ProjectService } from '../../../../core/services/project/project.service';
import { Project } from '../../../../core/services/project/project';
import { ProjectHeader } from '../../common/project-header/project-header';
import { ProjectTechnologies } from '../../common/project-technologies/project-technologies';
import { ProjectFeatureMatrix } from '../../common/project-feature-matrix/project-feature-matrix';

@Component({
  imports: [ProjectHeader, ProjectTechnologies, ProjectFeatureMatrix],
  selector: 'app-omisearch-page',
  styleUrl: './omisearch-page.css',
  templateUrl: './omisearch-page.html',
})
export class OmisearchPage {
  project: Project;
  projectsService = inject(ProjectService);

  constructor() {
    this.project = this.projectsService.projects.find(
      (project) => project.title === 'Omisearch',
    ) as Project;
  }
}
