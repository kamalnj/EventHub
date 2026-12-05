import { TestBed } from '@angular/core/testing';
import { EventService } from './event';

describe('EventService', () => {
  let service: EventService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(EventService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should return all events', () => {
    const events = service.getEvents();

    expect(events.length).toBe(4);
  });

  it('should return an event by its ID', () => {
    const event = service.getEventById(1);

    expect(event).toBeDefined();
    expect(event?.title).toBe('Angular Developer Conference');
  });

  it('should return undefined for an unknown ID', () => {
    const event = service.getEventById(999);

    expect(event).toBeUndefined();
  });
  it('should fail intentionally for CI demonstration', () => {
  expect(true).toBe(false);
});
});
