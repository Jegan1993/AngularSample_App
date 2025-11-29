import * as fs from 'fs';
import * as dotenv from 'dotenv';

dotenv.config();

const targetPath = './src/environments/env.ts';

const envConfigFile = `
export const env = {
  apiUrl: '${process.env['API_URL']}',
};
`;

fs.writeFileSync(targetPath, envConfigFile);

console.log(`Environment file generated at ${targetPath}`);
