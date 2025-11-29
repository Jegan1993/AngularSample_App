import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CarService } from '../../services/car';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-car-edit',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './car-edit.html',
})
export class CarEditComponent implements OnInit {
  id: string = '';
  car: any = {};

  constructor(
    private route: ActivatedRoute,
    private carService: CarService,
    private router: Router
  ) {}

  ngOnInit() {
    this.route.params.subscribe((params) => {
      this.id = params['id'];

      this.carService.getCarById(this.id).subscribe((res) => {
        console.log('Car loaded:', res);

        this.car = res; // important!
      });
    });
  }

  updateCar() {
    this.carService.updateCar(this.id, this.car).subscribe({
      next: (res) => {
        console.log('Update success:', res);
        this.router.navigate(['/cars']);
      },
      error: (err) => {
        console.error('Update error:', err);
        alert('Update failed!');
      },
    });
  }
}
