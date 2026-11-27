import { Component } from '@angular/core';
import { NgxChartsModule } from '@swimlane/ngx-charts';

@Component({
  imports: [NgxChartsModule],
  selector: 'app-grafica-component',
  styleUrl: './grafica-component.css',
  templateUrl: './grafica-component.html',
})
export class GraficaComponent {
  datos = [
    { name: 'Enero', value: 40 },
    { name: 'Febrero', value: 55 },
    { name: 'Marzo', value: 30 },
    { name: 'Abril', value: 70 },
  ];
}
