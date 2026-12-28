import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Contact } from './contact';

describe('Contact', () => {
  let fixture: ComponentFixture<Contact>;
  let element: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Contact],
    }).compileComponents();

    fixture = TestBed.createComponent(Contact);
    element = fixture.nativeElement;

    await fixture.whenStable();
  });

  it('has the contact id on the section', () => {
    const section = element.querySelector('section');

    expect(section?.id).toBe('contact');
  });

  it('link the email address to its mailto: URL', () => {
    const email = element.querySelector('.email a');

    expect(email?.textContent).toBe('dev@msilveira.com');
    expect(email?.getAttribute('href')).toBe('mailto:dev@msilveira.com');
  });
});
