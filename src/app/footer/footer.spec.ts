import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Footer } from './footer';

describe('Footer', () => {
  let fixture: ComponentFixture<Footer>;
  let element: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Footer],
    }).compileComponents();

    vi.setSystemTime(new Date('2030-06-01'));
    fixture = TestBed.createComponent(Footer);
    element = fixture.nativeElement;

    await fixture.whenStable();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('shows the current year', () => {
    const footer = element.querySelector('footer');

    expect(footer?.textContent).toContain('© 2030');
  });
});
