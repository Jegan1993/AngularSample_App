import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CarService } from '../../services/car';
import { Router } from '@angular/router';

@Component({
  selector: 'app-car-add',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './car-add.html',
})
export class CarAddComponent {
  car = {
    ProductName: '',
    Brand: '',
    Price: 0,
    Image: '',
  };

  constructor(private carService: CarService, private router: Router) {}

  saveCar() {
    this.carService.createCar(this.car).subscribe(() => {
      this.router.navigate(['/cars']);
    });
  }
}
