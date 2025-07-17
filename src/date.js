const dateFormatter = require('./index');

console.log('Timestamp: ', dateFormatter.getTimestamp());
console.log('Fecha en español: ', dateFormatter.getLongTime('es-ES'));
console.log('Fecha en inglés: ', dateFormatter.getLongTime('en-US'));
