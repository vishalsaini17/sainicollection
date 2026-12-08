import * as migration_20261206_102024_initial from './20261206_102024_initial';
import * as migration_20261207_173422_pages_and_menu from './20261207_173422_pages_and_menu';
import * as migration_20261208_091804_page_blocks from './20261208_091804_page_blocks';
import * as migration_20261208_091926_remove_page_globals from './20261208_091926_remove_page_globals';

export const migrations = [
  {
    up: migration_20261206_102024_initial.up,
    down: migration_20261206_102024_initial.down,
    name: '20261206_102024_initial',
  },
  {
    up: migration_20261207_173422_pages_and_menu.up,
    down: migration_20261207_173422_pages_and_menu.down,
    name: '20261207_173422_pages_and_menu',
  },
  {
    up: migration_20261208_091804_page_blocks.up,
    down: migration_20261208_091804_page_blocks.down,
    name: '20261208_091804_page_blocks',
  },
  {
    up: migration_20261208_091926_remove_page_globals.up,
    down: migration_20261208_091926_remove_page_globals.down,
    name: '20261208_091926_remove_page_globals'
  },
];
