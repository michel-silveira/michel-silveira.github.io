import { Component } from '@angular/core';
import { ProjectCard } from './project-card/project-card';
import { Project } from './project';

@Component({
  imports: [ProjectCard],
  selector: 'app-projects',
  styleUrl: './projects.scss',
  templateUrl: './projects.html',
})
export class Projects {
  protected readonly projects: Project[] = [
    {
      meta: 'Angular 22',
      title: 'This homepage',
      description:
        'Started in 2020 as a university assignment, now rebuilt with Angular and deployed with GitHub Actions.',
      tags: ['Angular', 'TypeScript', 'SCSS'],
      repo: 'https://github.com/michel-silveira/michel-silveira.github.io',
    },
    {
      meta: 'Node.js',
      title: 'Steam Bot',
      description: 'A Steam bot running on Node.js, ready to configure and use.',
      tags: ['JavaScript', 'Node.js', 'Steam API'],
      repo: 'https://github.com/michel-silveira/steam-bot',
    },
    {
      meta: 'Java',
      title: 'BDO Calculator',
      description: 'A marketplace tax calculator for Black Desert Online.',
      tags: ['Java', 'CLI'],
      repo: 'https://github.com/michel-silveira/blackdesert-mp-tax-calculator',
    },
  ];
}
