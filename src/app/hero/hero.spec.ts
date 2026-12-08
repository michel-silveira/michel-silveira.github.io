import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Hero } from './hero';

describe('Hero', () => {
  let fixture: ComponentFixture<Hero>;
  let element: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Hero],
    }).compileComponents();

    fixture = TestBed.createComponent(Hero);
    element = fixture.nativeElement;

    await fixture.whenStable();
  });

  it('shows name in the heading', async () => {
    const heading = element.querySelector<HTMLHeadingElement>('h1')!;

    expect(heading.textContent).toContain('Michel');
  });

  it('links the action buttons to projects and GitHub', async () => {
    const links = element.querySelectorAll<HTMLAnchorElement>('.actions a');

    expect(links.length).toBe(2);

    const hrefs = Array.from(links, (link) => link.getAttribute('href'));

    expect(hrefs).toEqual(['#projects', 'https://github.com/michel-silveira']);
  });
});
