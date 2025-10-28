import { globSync } from 'glob';
import { execSync } from 'child_process';

const files = globSync('src/locales/message.*.json');
const command = `npx localize-translate -s "*.js" -t ${files.join(' ')} -o dist/build/{{LOCALE}} -r ./dist/build`;

try {
  execSync(command, { stdio: 'inherit' });
} catch (error) {
  console.error('Error running localize-translate:', error);
  process.exit(1);
}