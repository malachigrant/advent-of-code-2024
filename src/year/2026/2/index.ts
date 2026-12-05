const DIST_MAP: Record<string, number> = {};

let str = 'roygbv';
for (let i = 0; i < str.length; i++) {
  for (let j = i; j < str.length; j++) {
    const key = `${str[i]}${str[j]}`;
    if (i === j) {
      DIST_MAP[key] = 6;
    } else {
      DIST_MAP[key] = Math.abs(i - j);
      const key2 = `${str[j]}${str[i]}`;
      DIST_MAP[key2] = 6 - Math.abs(j - i);
    }
  }
}

console.log(DIST_MAP);

export function part1(lines: string[]) {
  const input = lines[0].split('');
  let current = 'r';
  let total = 0;
  input.forEach((c, i) => {
    const key = `${current}${c}`;
    total += DIST_MAP[key];
    current = c;
  });
  return total;
}

export function part2(lines: string[]) {
  const input = lines[0].split('');
  let newInput = [];
  input.forEach((c, i) => {
    if (c === 'r') {
      newInput.push('r');
    }
  });
  input.forEach((c, i) => {
    if (c === 'v') {
      newInput.push('v');
    }
  });
  input.forEach((c, i) => {
    if (c === 'b') {
      newInput.push('b');
    }
  });
  input.forEach((c, i) => {
    if (c === 'g') {
      newInput.push('g');
    }
  });
  input.forEach((c, i) => {
    if (c === 'y') {
      newInput.push('y');
    }
  });
  input.forEach((c, i) => {
    if (c === 'o') {
      newInput.push('o');
    }
  });
  return part1([newInput.join('')]);
}
