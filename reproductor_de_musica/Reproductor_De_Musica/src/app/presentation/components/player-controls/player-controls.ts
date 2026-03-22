import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-player-controls',
  templateUrl: './player-controls.html',
  styleUrls: ['./player-controls.scss'],
  standalone: true,
  imports: [CommonModule],
})
export class PlayerControlsComponent {
  @Input() isPlaying: boolean = false; 
  @Output() previous = new EventEmitter<void>(); 
  @Output() next = new EventEmitter<void>(); 
}
