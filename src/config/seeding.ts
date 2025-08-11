import { Umzug, SequelizeStorage } from 'umzug';
import sequelize from './database';

export const seeder = new Umzug({
  migrations: {
    glob: 'seeders/*.js',
  },
  context: sequelize.getQueryInterface(),
  storage: new SequelizeStorage({ sequelize }),
  logger: console,
});