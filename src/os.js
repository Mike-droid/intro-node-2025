import {
	platform as _platform,
	arch as _arch,
	cpus,
	totalmem,
	freemem,
	uptime as _uptime,
} from 'os';

function showSystemInfo() {
	const systemInfo = {
		platform: _platform(),
		arch: _arch(),
		cpuCount: cpus().length,
		totalMemory: totalmem(),
		freeMemory: freemem(),
		uptime: _uptime(),
	};

	console.log('System Information:');
	console.table(systemInfo);
}

showSystemInfo();
