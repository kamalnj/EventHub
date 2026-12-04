import { Injectable } from '@angular/core';
import { EventItem } from '../models/event.model';

@Injectable({
  providedIn: 'root'
})
export class EventService {

  private events: EventItem[] = [
    {
      id: 1,
      title: 'Angular Developer Conference',
      description: 'Discover the latest Angular features and best practices.',
      category: 'Conference',
      date: '2027-01-15',
      location: 'Paris, France',
      image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87'
    },
    {
      id: 2,
      title: 'Web Development Workshop',
      description: 'Improve your frontend development skills with experts.',
      category: 'Workshop',
      date: '2027-01-20',
      location: 'Casablanca, Morocco',
      image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3'
    },
    {
      id: 3,
      title: 'Tech Innovation Summit',
      description: 'Explore innovation, AI and emerging technologies.',
      category: 'Summit',
      date: '2027-02-05',
      location: 'London, UK',
      image: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2'
    },
    {
      id: 4,
      title: 'Global Hackathon 2027',
      description: 'Collaborate with developers and build innovative projects.',
      category: 'Hackathon',
      date: '2027-02-15',
      location: 'Online',
      image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d'
    }
  ];

  getEvents(): EventItem[] {
    return this.events;
  }

  getEventById(id: number): EventItem | undefined {
    return this.events.find(event => event.id === id);
  }
}