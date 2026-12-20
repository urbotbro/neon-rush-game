import {randomBytes} from 'node:crypto';
console.log('Save privately. Run once per new deployment. Never commit these keys.');
for(const name of ['NR_PEPPER','NR_ADMIN_KEY'])console.log(name+'='+randomBytes(32).toString('hex'));
