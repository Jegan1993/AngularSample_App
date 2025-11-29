import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; // 👈 Add this
import { Router } from '@angular/router';
import { CarService } from '../../services/car';

@Component({
  selector: 'app-car-list',
  standalone: true,
  imports: [CommonModule], // 👈 Add this line
  templateUrl: './car-list.html',
  styleUrls: ['./car-list.css'],
})
export class CarListComponent implements OnInit {
  cars: any[] = [];

  constructor(private carService: CarService, private router: Router) {}

  ngOnInit() {
    this.getCars();
  }
  getCars() {
    this.carService.getCars().subscribe((res: any) => {
      console.log('API Response:', res);
      this.cars = res.carProduct;
    });
  }

  addCar() {
    this.router.navigate(['cars/add']);
  }

  editCar(id: string) {
    this.router.navigate(['cars/edit', id]);
  }

  deleteCar(id: string) {
    this.carService.deleteCar(id).subscribe(() => {
      this.getCars();
    });
  }
}
