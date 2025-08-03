import { Buffer } from 'buffer';

const buffer = Buffer.from('Hello, World!', 'utf8');
console.log(buffer);
console.log(buffer.toString());
console.log(buffer.toString('hex'));
console.log(buffer.toString('base64'));
console.log(buffer.toString('ascii'));
console.log(buffer.toString('utf8'));

const bufferAlloc = Buffer.alloc(10);
console.log(bufferAlloc);
console.log(bufferAlloc.toString());

bufferAlloc.write('node.js');
console.log(bufferAlloc);
console.log(bufferAlloc.toString());

const bufferToString = bufferAlloc.toString('utf8', 0, 7);
console.log(bufferToString);
