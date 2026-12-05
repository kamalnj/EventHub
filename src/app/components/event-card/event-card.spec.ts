
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EventCard } from './event-card';

describe('EventCard', () => {
  let component: EventCard;
  let fixture: ComponentFixture<EventCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EventCard]
    }).compileComponents();

    fixture = TestBed.createComponent(EventCard);
    component = fixture.componentInstance;

    fixture.componentRef.setInput('event', {
      id: 1,
      title: 'Angular Developer Conference',
      description: 'Discover Angular features.',
      category: 'Conference',
      date: '2027-01-15',
      location: 'Paris, France',
      image: 'https://example.com/event.jpg'
    });

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
