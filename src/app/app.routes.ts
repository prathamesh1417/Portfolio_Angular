import { Routes } from '@angular/router';

/** Each route's `data` feeds the SeoService (title + meta description). */
export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home.component').then((m) => m.HomeComponent),
    data: { title: '', description: 'Portfolio of Prathamesh Parmar, a .NET full-stack developer in Mumbai with 2 years of experience in C#, ASP.NET Core Web API, Angular and SQL Server.' },
  },
  {
    path: 'about',
    loadComponent: () => import('./pages/about.component').then((m) => m.AboutComponent),
    data: { title: 'About', description: 'Background, career path and working approach of .NET full-stack developer Prathamesh Parmar.' },
  },
  {
    path: 'skills',
    loadComponent: () => import('./pages/skills.component').then((m) => m.SkillsComponent),
    data: { title: 'Skills', description: 'C#, ASP.NET Core, Angular, SQL Server and other skills, each linked to the work where it was used.' },
  },
  {
    path: 'experience',
    loadComponent: () => import('./pages/experience.component').then((m) => m.ExperienceComponent),
    data: { title: 'Experience', description: 'Associate Software Engineer at Envecon Software and Web Developer intern at Sevysis Software.' },
  },
  {
    path: 'projects',
    loadComponent: () => import('./pages/projects.component').then((m) => m.ProjectsComponent),
    data: { title: 'Projects', description: 'Container maintenance and repair, yard management and ERP projects, filterable by category and technology.' },
  },
  {
    path: 'projects/:slug',
    loadComponent: () => import('./pages/project-detail.component').then((m) => m.ProjectDetailComponent),
    data: { seoManaged: true },
  },
  {
    path: 'achievements',
    loadComponent: () => import('./pages/achievements.component').then((m) => m.AchievementsComponent),
    data: { title: 'Achievements', description: 'Measured results: 40% faster issue resolution, 30% faster SQL execution and 15% fewer API errors.' },
  },
  {
    path: 'education',
    loadComponent: () => import('./pages/education.component').then((m) => m.EducationComponent),
    data: { title: 'Education', description: 'B.E. in AI and Data Science, Microsoft Azure Fundamentals (AZ-900) and .NET full-stack training.' },
  },
  {
    path: 'resume',
    loadComponent: () => import('./pages/resume.component').then((m) => m.ResumeComponent),
    data: { title: 'Resume', description: 'View or download the resume of Prathamesh Parmar as a PDF.' },
  },
  {
    path: 'contact',
    loadComponent: () => import('./pages/contact.component').then((m) => m.ContactComponent),
    data: { title: 'Contact', description: 'Contact Prathamesh Parmar about .NET full-stack or backend developer roles.' },
  },
  {
    path: '**',
    loadComponent: () => import('./pages/not-found.component').then((m) => m.NotFoundComponent),
    data: { title: 'Page not found', description: 'This page does not exist.' },
  },
];
