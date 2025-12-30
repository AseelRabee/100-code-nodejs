import { exec } from 'child_process';
exec('node -v', (_, stdout) => console.log(stdout));