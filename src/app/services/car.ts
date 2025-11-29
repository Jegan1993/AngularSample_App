import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CarService {
  private baseUrl = 'http://localhost:8080/api';

  constructor(private http: HttpClient) {}

  private getAuthHeaders() {
    const token = localStorage.getItem('authToken');
    return {
      headers: new HttpHeaders({
        Authorization: `Bearer ${token}`,
      }),
    };
  }

  // Create
  createCar(data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/create`, data, this.getAuthHeaders());
  }

  getCars(): Observable<any> {
    return this.http.get(`${this.baseUrl}/view`, this.getAuthHeaders());
  }

  getCarById(id: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/getId/${id}`, this.getAuthHeaders());
  }

  
  searchCar(key: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/viewData/${key}`, this.getAuthHeaders());
  }

  updateCar(id: string, data: any) {
    const formData = new FormData();
    formData.append('ProductName', data.ProductName);
    formData.append('Brand', data.Brand);
    formData.append('Price', data.Price);
    if (data.Image) formData.append('image', data.Image);

    return this.http.put(`${this.baseUrl}/update/${id}`, formData, this.getAuthHeaders());
  }

  deleteCar(id: string): Observable<any> {
    return this.http.delete(`${this.baseUrl}/delete/${id}`, this.getAuthHeaders());
  }
}
