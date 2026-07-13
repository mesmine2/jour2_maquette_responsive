import { Component } from '@angular/core';
import { MainComponent } from '../main/main.component';
import { AsideComponent } from '../aside/aside.component';

@Component({
  selector: 'app-container',
  imports: [MainComponent,AsideComponent],
  templateUrl: './container.component.html',
  styleUrl: './container.component.css',
})
export class ContainerComponent {}
