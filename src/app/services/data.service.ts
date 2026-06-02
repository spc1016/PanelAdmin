import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:5000';

  // --- CLIENTS ---
  getClients(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/clientes`);
  }

  getClientById(id: string): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/clientes/${id}`);
  }

  deleteClient(id: string): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/clientes/${id}`);
  }

  updateClient(id: string, data: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/clientes/${id}`, data);
  }

  getClientDietas(id: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/clientes/${id}/dietas`);
  }

  getClientRutinas(id: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/clientes/${id}/rutinas`);
  }

  getClientWeightLogs(id: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/clientes/${id}/seguimientos`);
  }

  getClientWorkoutLogs(id: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/clientes/${id}/historial-entrenamientos`);
  }

  // --- ADMINS ---
  getAdmins(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/admins`);
  }

  createAdmin(data: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/admins`, data);
  }

  updateAdmin(id: string, data: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/admins/${id}`, data);
  }

  deleteAdmin(id: string): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/admins/${id}`);
  }

  // --- FOOD CATALOG ---
  getFoods(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/alimentos`);
  }

  createFood(data: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/alimentos`, data);
  }

  updateFood(id: string, data: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/alimentos/${id}`, data);
  }

  deleteFood(id: string): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/alimentos/${id}`);
  }

  // --- EXERCISE CATALOG ---
  getExercises(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/ejercicios`);
  }

  createExercise(data: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/ejercicios`, data);
  }

  updateExercise(id: string, data: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/ejercicios/${id}`, data);
  }

  deleteExercise(id: string): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/ejercicios/${id}`);
  }

  // --- COMMUNITY MODERATION ---
  getPosts(limit = 20): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/posts?limit=${limit}`);
  }

  deletePost(id: string): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/posts/${id}`);
  }

  deleteComment(postId: string, commentIndex: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/posts/${postId}/comentarios/${commentIndex}`);
  }
}
