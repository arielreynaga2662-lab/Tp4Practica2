const calcularPromedio = (notas) => {
    if (!notas || notas.length === 0) return 0;
    const suma = notas.reduce((acum, nota) => acum + nota, 0);
    return suma / notas.length;
};

const filtrarAprobados = (alumnos) => {
    return alumnos.filter(alumno => alumno.nota >= 6);
};

const formatearAlumnos = (alumnos) => {
    return alumnos.map(alumno => `Nombre: ${alumno.nombre} - Nota: ${alumno.nota}`);
};

const buscarAlumno = (alumnos, nombre) => {
    return alumnos.find(alumno => alumno.nombre.toLowerCase() === nombre.toLowerCase());
};

console.log("=== Pruebas de ejercicios TP4 ===");

const notas = [7, 8, 6, 9, 5];
console.log("Promedio de notas [7,8,6,9,5]:", calcularPromedio(notas));

const alumnos = [
    { nombre: "Ariel", nota: 8 },
    { nombre: "Luis", nota: 5 },
    { nombre: "Pedro", nota: 7 },
    { nombre: "Lucia", nota: 6 },
    { nombre: "Carlos", nota: 4 }
];
console.log("Alumnos aprobados (nota >= 6):", filtrarAprobados(alumnos));

console.log("Lista formateada:", formatearAlumnos(alumnos));

console.log("Buscar 'Pedro':", buscarAlumno(alumnos, "Pedro"));
console.log("Buscar 'Ariel' (sin distinguir mayúsculas):", buscarAlumno(alumnos, "Ariel"));
console.log("Buscar 'Carlos' (no existe):", buscarAlumno(alumnos, "Carlos"));