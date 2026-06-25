import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';

export interface GhaithExercise {
  id: string;
  title: string;
  type: string;
  description: string;
  contentUrl: string;
  durationMinutes: number;
  difficultyLevel: string;
  exerciseTips: string[];
}
@Injectable({
  providedIn: 'root',
})
export class SelfHelp {

  private apiUrl = 'https://0c2d-197-59-191-24.ngrok-free.app/api/SelfHelp';

  constructor(private http: HttpClient) { }

  getAllExercises(): Observable<GhaithExercise[]> {
    return this.http.get<GhaithExercise[]>(this.apiUrl);
  }
  getExerciseById(id: string): Observable<GhaithExercise> {
    return this.http.get<GhaithExercise>(`${this.apiUrl}/${id}`);
  }

}
