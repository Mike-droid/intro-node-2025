console.log('hora actual: ', new Date().toLocaleTimeString());

console.time('setTimeout');
setTimeout(() => {
	console.log('timeout body');
	console.timeEnd('setTimeout');
}, 2000);

console.log('después del timeout');

console.time('setImmediate');
setImmediate(() => {
	console.log('setImmediate body');
	console.log('hora actual: ', new Date().toLocaleTimeString());
	console.timeEnd('setImmediate');
}, 3000);

console.log('después del setImmediate');

const interval = setInterval(() => {
	console.log('setInterval body');
}, 3000);

setTimeout(() => {
	clearInterval(interval);
	console.log('interval cleared');
}, 10000);

const timeout = setTimeout(() => {
	console.log('timeout body');
}, 10000);

clearTimeout(timeout);
