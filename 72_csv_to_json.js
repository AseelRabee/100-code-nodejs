import readline from 'readline';
const rl = readline.createInterface({ input: process.stdin });
rl.on('line', line => {
  const [name, age] = line.split(',');
  console.log(JSON.stringify({ name, Number: Number(age) }));
});