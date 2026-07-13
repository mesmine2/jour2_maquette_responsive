import { Component } from '@angular/core';
import { HeaderComponent } from './components/header/header.component';
import { ContainerComponent } from './components/container/container.component';
import { FooterComponent } from './components/footer/footer.component';
@Component({
selector: 'app-root',
imports: [HeaderComponent, ContainerComponent, FooterComponent],
templateUrl: './app.html',
styleUrl: './app.css'
})
export class App {
}