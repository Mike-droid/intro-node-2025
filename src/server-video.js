import http from 'http';
import fs from 'fs';
import path, { dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));

const server = http.createServer((req, res) => {
	if (req.url === '/video') {
		const videoPath = path.join(__dirname, 'video.mp4');
		const stat = fs.statSync(videoPath);
		console.log('🚀 ~ stat:', stat);

		res.writeHead(200, {
			'Content-Type': 'video/mp4',
			'Content-Length': stat.size,
		});

		const readStream = fs.createReadStream(videoPath);
		readStream.on('data', (chunk) => {
			console.count('chunk');
			console.log(`chunk size: ${chunk.length} bytes`);
		});

		readStream.pipe(res);
	} else {
		res.writeHead(404, { 'Content-Type': 'text/plain' });
		res.end('Not Found');
	}
});

server.listen(3000, 'localhost', () => {
	console.log('Servidor escuchando en http://localhost:3000');
});
