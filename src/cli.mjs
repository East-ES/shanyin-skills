import {readFileSync} from 'node:fs';
try {
  let args = process.argv.slice(2);
  if (args.length === 1 && args[0] === '--stdin') {
    const text = readFileSync(0,'utf8').trim();
    args = text ? text.split(/\s+/) : [];
  }
  console.log(JSON.stringify(run(args), null, 2));
} catch (error) {
  console.error(error.message);
  process.exitCode = 2;
}
