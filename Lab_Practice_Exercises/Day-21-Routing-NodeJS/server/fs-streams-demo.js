const fs = require('fs');
const path = require('path');

const dataFile = path.join(__dirname, 'student-log.txt');
const copyFile = path.join(__dirname, 'student-log-copy.txt');

// 1. Buffer demonstration
const rawText = 'WTN-101 | Aarav Sharma | CSE | GPA: 9.1\nWTN-102 | Priya Nair | IT | GPA: 9.4\n';
const buffer = Buffer.from(rawText, 'utf-8');
console.log('--- Buffer Demo ---');
console.log('Buffer byte length:', buffer.length);
console.log('Buffer hex preview:', buffer.subarray(0, 16).toString('hex'));

// 2. File System (fs) write & read demonstration
fs.writeFileSync(dataFile, buffer);
console.log('\n--- File System (fs) Demo ---');
console.log('Wrote file:', dataFile);
const readBack = fs.readFileSync(dataFile, 'utf-8');
console.log('Read file contents:\n' + readBack.trim());

// 3. Streams demonstration (Readable -> Writable pipe)
console.log('\n--- Streams Demo ---');
const readStream = fs.createReadStream(dataFile, { encoding: 'utf-8', highWaterMark: 32 });
const writeStream = fs.createWriteStream(copyFile);

readStream.on('data', (chunk) => {
  console.log(`Stream chunk (${chunk.length} chars): ${JSON.stringify(chunk)}`);
});

readStream.pipe(writeStream);

writeStream.on('finish', () => {
  console.log('Stream pipe complete ->', copyFile);
});
