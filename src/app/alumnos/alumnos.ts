import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms'; 
import { CommonModule } from '@angular/common'; 


interface Alumno {

codigo: number; 
nombre: string; 
curso: string; 
practicas: number; 
parcial: number; 
final:number; 
promedio: number; 
condicion: string; 
estado: string; 
}

@Component({
  selector: 'app-alumnos',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './alumnos.html',
  styleUrls: ['./alumnos.css']   // ← aquí el cambio
})
export class Alumnos {
   alumnos: Alumno[] = []; 

   alumnoAct: Alumno = {
    codigo: 0, 
    nombre: '',
    curso: '',
    practicas: 0,
    parcial: 0,
    final: 0,
    promedio: 0,
    condicion: '',
    estado: '',

   };
         modoEdicion: boolean = false; 

   calcularPromedio(alumno: Alumno): number {
    return (alumno.practicas * 0.20) + (alumno.parcial *0.40) + (alumno.final * 0.40);

   }

   obtenerCondicion(promedio: number): string {
    return promedio >= 10.5 ? 'Aprobado' : 'Desaprobado';
 
   }

   obtenerEstado(promedio: number): string {
    if (promedio <= 5) return 'Pésimo'; 
    if (promedio <= 10) return 'Malo';
    if (promedio <= 15) return 'Regular';
    if (promedio <= 18) return 'Bueno';
    return 'Excelente'
   }
    
   agregarAlumno() {
    this.alumnoAct.promedio = this.calcularPromedio(this.alumnoAct);
    this.alumnoAct.condicion = this.obtenerCondicion(this.alumnoAct.promedio);
    this.alumnoAct.estado = this.obtenerEstado(this.alumnoAct.promedio);

    this.alumnos.push({...this.alumnoAct })
    this.limpiarFormulario();
   }

   seleccionarAlumno(alumno: Alumno) {
    this.alumnoAct = {...alumno};
    this.modoEdicion = true; 
   }

   modificarAlumno() {
    let index = this.alumnos.findIndex(a => a.codigo === this.alumnoAct.codigo);
    if (index !== -1) {
        this.alumnoAct.promedio = this.calcularPromedio(this.alumnoAct);
        this.alumnoAct.condicion = this.obtenerCondicion(this.alumnoAct.promedio);
        this.alumnoAct.estado = this.obtenerEstado(this.alumnoAct.promedio);

        this.alumnos[index] = {...this.alumnoAct };
        this.modoEdicion = false; 
        this.limpiarFormulario();

    }
   }
  

   eliminarAlumno(codigo: number){
    this.alumnos = this.alumnos.filter(a => a.codigo !==codigo);

   }

   limpiarFormulario(){
    this.alumnoAct = {
      codigo: 0,
      nombre: '',
      curso: '',
      practicas: 0,
      parcial: 0,
      final: 0,
      promedio: 0,
      condicion: '',
      estado: '',
    };
   }
}
