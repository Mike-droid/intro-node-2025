const fs = require('fs');

const fileName = 'example.txt';

// CREATE
fs.writeFileSync(fileName, 'Hola, este es un archivo de ejemplo');
console.log('Archivo creado correctamente.');

// READ
const content = fs.readFileSync(fileName, 'utf-8');
console.log('Contenido del archivo: ', content);


// UPDATE
fs.appendFileSync(fileName, '\nEste es un texto añadido al archivo.');
console.log('Archivo actualizado correctamente.');

// DELETE
fs.unlinkSync(fileName);
console.log('Archivo eliminado correctamente.');