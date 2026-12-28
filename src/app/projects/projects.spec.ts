import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Project } from './project';
import { Projects } from './projects';

describe('Projects', () => {
  let fixture: ComponentFixture<Projects>;
  let element: HTMLElement;
  let projects: Project[];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Projects],
    }).compileComponents();

    fixture = TestBed.createComponent(Projects);
    element = fixture.nativeElement;
    projects = fixture.componentInstance['projects'];

    await fixture.whenStable();
  });

  it('renders one card per project', () => {
    const cards = element.querySelectorAll('.projects .card');

    expect(projects.length).toBeGreaterThan(0);
    expect(cards.length).toBe(projects.length);
  });

  it("links each card to its project's repository", () => {
    const links = element.querySelectorAll<HTMLAnchorElement>('.repo');
    const hrefs = Array.from(links, (link) => link.getAttribute('href'));

    expect(hrefs).toEqual(projects.map((project) => project.repo));
  });
});
