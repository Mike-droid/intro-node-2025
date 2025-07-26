console.log('¡un texto!');

console.info('información relevante');

console.warn('esto es una advertencia');

console.error('esto es un error');

console.debug('esto es un mensaje de depuración');

console.trace('esto es una traza de pila');

console.assert(1 === 2, 'esto es una afirmación que fallará');
console.assert(1 === 1, 'esto es una afirmación que pasará');

console.group('Inicio del grupo');
console.log('Mensaje dentro del grupo');
console.groupEnd('Fin del grupo');
console.time('Tiempo de ejecución');
// Simulando una operación que toma tiempo
setTimeout(() => {
	console.timeEnd('Tiempo de ejecución');
}, 1000);
console.table([
	{ nombre: 'Miguel', edad: 30 },
	{ nombre: 'Ana', edad: 25 },
]);
