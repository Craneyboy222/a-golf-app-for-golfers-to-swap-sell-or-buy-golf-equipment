import { Umzug, SequelizeStorage } from 'umzug';
import sequelize from './database';

export const migrator = new Umzug({
  migrations: {
    glob: 'migrations/*.js',
  },
  context: sequelize.getQueryInterface(),
  storage: new SequelizeStorage({ sequelize }),
  logger: console,
});