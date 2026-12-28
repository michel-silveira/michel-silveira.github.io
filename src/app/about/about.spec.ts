import { ComponentFixture, TestBed } from '@angular/core/testing';
import { About } from './about';

describe('About', () => {
  let fixture: ComponentFixture<About>;
  let element: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [About],
    }).compileComponents();

    fixture = TestBed.createComponent(About);
    element = fixture.nativeElement;

    await fixture.whenStable();
  });

  it('has the about id on the section and is labelled by its heading', () => {
    const section = element.querySelector('section');

    expect(section?.id).toBe('about');
    expect(section?.getAttribute('aria-labelledby')).toBe('about-title');
  });
});
