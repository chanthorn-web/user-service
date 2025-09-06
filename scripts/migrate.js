import { Umzug, SequelizeStorage } from 'umzug';
import path from 'path';
import { fileURLToPath } from 'url';
import { sequelize } from '../src/db/sequelize.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const umzug = new Umzug({
  migrations: { glob: path.join(__dirname, '..', 'migrations', '*.js') },
  context: sequelize.getQueryInterface(),
  storage: new SequelizeStorage({ sequelize, tableName: '_migrations' }),
  logger: console,
});

try {
  await sequelize.authenticate();
  await umzug.up();
  await sequelize.close();
  console.log('Migrations complete');
} catch (e) {
  console.error('Migration error:', e);
  process.exit(1);
}
