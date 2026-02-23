import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-faction-select',
  standalone: true,
  templateUrl: './faction-select.component.html',
  styleUrls: ['./faction-select.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FactionSelectComponent {
  private readonly router = inject(Router);

  startSession(): void {
    void this.router.navigate(['/game']);
  }
}
