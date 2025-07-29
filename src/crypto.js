import crypto from 'crypto';

const text = 'Hello, World!';

const hash = crypto.createHash('sha256');
hash.update(text);
const hashedText = hash.digest('hex');

console.log('Original text:', text);
console.log(hashedText);
