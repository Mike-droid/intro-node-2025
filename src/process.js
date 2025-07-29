const memoryUsage = process.memoryUsage();
const memoryUsageMB = Object.fromEntries(
	Object.entries(memoryUsage).map(([key, value]) => [
		key,
		(value / (1024 * 1024)).toFixed(2) + ' MB',
	])
);

const info = {
	pid: process.pid,
	path: process.cwd(),
	version: process.version,
	platform: process.platform,
	arch: process.arch,
	//envPath: process.env.PATH,
	userProfile: process.env.USERPROFILE || process.env.HOME,
	nodeEnv: process.env.NODE_ENV || undefined,
	memoryUsage: memoryUsageMB,
};

console.table(info);

process.on('exit', code => {
	console.log('proceso terminado: ', code)
})

process.on('SIGINT', ()=>{
	console.log('se recibió la señal de interrupción (Ctrl + C)')
	process.exit(0)
})

console.log('escribe algo y presiona enter o ctrl+c para salir');
process.stdin.on('data', data => {
	const input = data.toString().trim()

	if(input.toLowerCase() === 'salir'){
		console.log('comando de salida recibido')
		process.exit(0)
	} else {
		console.log(`mensaje: ${input}`)
		console.log('escribe SALIR para terminar')
	}
})
