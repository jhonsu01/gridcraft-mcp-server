import { describe, expect, it } from 'vitest';
import { resolveInstall } from '../../src/config.js';

describe('install detection (Windows folders and GRIDCRAFT_DIR)', () => {
  const win = (cli: string, env: NodeJS.ProcessEnv = { ProgramFiles: 'C:\\Program Files' }) => resolveInstall(env, (p) => p === cli, 'win32', 'C:\\Users\\u');
  it('finds gridcraft-cli in Program Files and in the ArtCraft Launcher folder', () => {
    expect(win('C:\\Program Files\\GridCraft\\gridcraft-cli.exe').cli).toBe('C:\\Program Files\\GridCraft\\gridcraft-cli.exe');
    expect(win('C:\\Program Files\\ArtCraft\\GridCraft\\gridcraft-cli.exe').cli).toBe('C:\\Program Files\\ArtCraft\\GridCraft\\gridcraft-cli.exe');
  });
  it('takes GRIDCRAFT_DIR naming a folder called like the app', () => {
    const cli = 'D:\\Tools\\GridCraft\\gridcraft-cli.exe';
    expect(win(cli, { GRIDCRAFT_DIR: 'D:\\Tools\\GridCraft' }).cli).toBe(cli);
  });
  it('still takes GRIDCRAFT_DIR naming the executable itself', () => {
    const cli = 'D:\\Tools\\GridCraft\\gridcraft-cli.exe';
    expect(win(cli, { GRIDCRAFT_DIR: cli }).cli).toBe(cli);
    const mac = resolveInstall({ GRIDCRAFT_DIR: '/Applications/GridCraft.app' }, (p) => p === '/Applications/GridCraft.app/Contents/MacOS/gridcraft-cli', 'darwin', '/Users/u');
    expect(mac.cli).toBe('/Applications/GridCraft.app/Contents/MacOS/gridcraft-cli');
  });
});
