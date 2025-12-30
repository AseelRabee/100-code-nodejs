import { spawn } from 'child_process';
spawn('node', ['-v']).stdout.pipe(process.stdout);