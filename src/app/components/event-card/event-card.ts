import { Component, Input } from '@angular/core';
import { EventItem } from '../../models/event.model';

@Component({
  imports: [],
  selector: 'app-event-card',
  styleUrl: './event-card.css',
  templateUrl: './event-card.html',
})
export class EventCard {
    @Input({ required: true }) event!: EventItem;
}
