import { Grid } from '../../../utils/Grid';

export function part1(lines: string[]) {
  const grid = Grid.parse(lines);
  grid.log();
  let count = 0;
  for (let x = 0; x < grid.getWidth() - 1; x++) {
    for (let y = 0; y < grid.getHeight() - 1; y++) {
      const value = grid.get(x, y);
      if (value !== '#') continue;
      for (
        let i = 1;
        i < Math.min(grid.getWidth() - x, grid.getHeight() - y);
        i++
      ) {
        const right = grid.get(x + i, y);
        const down = grid.get(x, y + i);
        const diag = grid.get(x + i, y + i);
        if (right === '#' && down === '#' && diag === '#') {
          count++;
        }
      }
    }
  }
  return count;
}

export function part2(lines: string[]) {
  const grid = Grid.parse(lines);
  grid.log();
  let count = 0;
  for (let x = 0; x < grid.getWidth() - 1; x++) {
    for (let y = 0; y < grid.getHeight() - 1; y++) {
      const value = grid.get(x, y);
      if (value !== '#') continue;
      for (let i = 1; i <= grid.getWidth() - x; i++) {
        for (let j = 0; j <= grid.getHeight() - 1; j++) {
          const offset = [i, j];
          const first = grid.get(x + offset[0], y + offset[1]);
          const second = grid.get(
            x + offset[0] - offset[1],
            y + offset[1] + offset[0],
          );
          const third = grid.get(x - offset[1], y + offset[0]);
          if (first === '#' && second === '#' && third === '#') {
            count++;
          }
        }
      }
    }
  }
  return count;
}
