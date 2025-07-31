import fs from 'fs';
import path from 'path';

const filePath = path.join(__dirname, './lorem.txt');

const readableStream = fs.createReadStream(filePath, {
	encoding: 'utf-8',
});

const writableStream = fs.createWriteStream('lorem-copy.txt');

readableStream.on('data', (chunk) => {
	console.log('Chunk:', chunk);
	writableStream.write(chunk);
});

readableStream.on('end', () => {
	console.log('Stream finished reading.');
	writableStream.end();
});

readableStream.on('error', (error) => {
	console.error('Error on reading:', error);
});

writableStream.on('error', (error) => {
	console.error('Error on writing:', error);
});
