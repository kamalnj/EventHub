import { Component, inject } from '@angular/core';
import { Navbar } from '../../components/navbar/navbar';
import { EventCard } from '../../components/event-card/event-card';
import { EventService } from '../../services/event';
@Component({
  imports: [Navbar , EventCard],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
   private eventService = inject(EventService);

  events = this.eventService.getEvents();
}
