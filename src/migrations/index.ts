import * as migration_20261206_102024_initial from './20261206_102024_initial';
import * as migration_20261207_173422_pages_and_menu from './20261207_173422_pages_and_menu';

export const migrations = [
  {
    up: migration_20261206_102024_initial.up,
    down: migration_20261206_102024_initial.down,
    name: '20261206_102024_initial',
  },
  {
    up: migration_20261207_173422_pages_and_menu.up,
    down: migration_20261207_173422_pages_and_menu.down,
    name: '20261207_173422_pages_and_menu'
  },
];
