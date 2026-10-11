import {
  ChangeDetectorRef,
  Component,
  OnDestroy,
  OnInit,
} from '@angular/core';

@Component({
  selector: 'app-countdown',
  standalone: true,
  templateUrl: './countdown.component.html',
  styleUrls: ['./countdown.component.css'],
})
export class CountdownComponent implements OnInit, OnDestroy {
  private intervalId?: ReturnType<typeof setInterval>;

  remainingTime = {
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  };

  private readonly travelDate = new Date(2026, 10, 7, 0, 0, 0);

  constructor(private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.updateCountdown();

    this.intervalId = setInterval(() => {
      this.updateCountdown();
      this.cdr.detectChanges();
    }, 1000);
  }

  ngOnDestroy(): void {
    if (this.intervalId !== undefined) {
      clearInterval(this.intervalId);
    }
  }

  private updateCountdown(): void {
    const difference = Math.max(
      0,
      this.travelDate.getTime() - Date.now()
    );

    const totalSeconds = Math.floor(difference / 1000);

    this.remainingTime = {
      days: Math.floor(totalSeconds / 86400),
      hours: Math.floor((totalSeconds % 86400) / 3600),
      minutes: Math.floor((totalSeconds % 3600) / 60),
      seconds: totalSeconds % 60,
    };
  }
}