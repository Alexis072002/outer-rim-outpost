import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-ending',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './ending.component.html',
  styleUrls: ['./ending.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class EndingComponent {}
