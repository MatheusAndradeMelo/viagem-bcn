import { Component } from '@angular/core';
import { CountdownComponent } from './countdown.component';

interface Stop {
  time: string;
  period: string;
  title: string;
  area: string;
  description: string;
  duration: string;
  image: string;
  tag: string;
  mapUrl: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CountdownComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  completedStops = new Set<number>();
  showStory = false;

  stops: Stop[] = [
    { time: '09:00', period: 'MANHÃ', title: 'Plaça de Catalunya', area: 'EIXAMPLE · CENTRO', description: 'Comecem no coração da cidade. Café, fotos e uma caminhada tranquila em direção ao centro histórico.', duration: '30–45 min', image: 'https://images.unsplash.com/photo-1583422409516-2895a77efded?auto=format&fit=crop&w=1200&q=85', tag: 'START HERE', mapUrl: 'https://www.google.com/maps/search/?api=1&query=Pla%C3%A7a+de+Catalunya+Barcelona' },
    { time: '11:00', period: 'MEIO-DIA', title: 'The Hasher Club', area: 'POBLE-SEC · SANTS-MONTJUÏC', description: 'Parada prevista no The Hasher Club. Confirmem previamente a morada, as condições de adesão e a disponibilidade diretamente com o espaço.', duration: '60–90 min', image: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1200&q=85', tag: 'CLUB STOP 01', mapUrl: 'https://www.google.com/maps/search/?api=1&query=The+Hasher+Club+Carrer+de+Radas+13+Barcelona' },
    { time: '16:00', period: 'FIM DE TARDE', title: 'Gorilla Social Club', area: 'EIXAMPLE · CARRER DE CARTAGENA', description: 'Segunda parada planeada. Confirmem a localização exata, a admissão e os horários com o clube antes de sair para lá.', duration: '60–90 min', image: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&w=1200&q=85', tag: 'CLUB STOP 02', mapUrl: 'https://www.google.com/maps/search/?api=1&query=Gorilla+Social+Club+Carrer+Cartagena+204+Barcelona' },
  ];

  toggleStop(index: number): void {
    const next = new Set(this.completedStops);
    next.has(index) ? next.delete(index) : next.add(index);
    this.completedStops = next;
  }

  isCompleted(index: number): boolean {
    return this.completedStops.has(index);
  }

  get progress(): number {
    return Math.round((this.completedStops.size / this.stops.length) * 100);
  }
}
