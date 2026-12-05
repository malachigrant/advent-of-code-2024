export function part1(lines: string[]) {
  let counts = new Map<number, number>();
  lines.map(Number).forEach((num) => {
    if (counts.has(num)) {
      counts.set(num, counts.get(num)! + 1);
    } else {
      counts.set(num, 1);
    }
  });
  const vals = [];
  for (let i = 0; i < 3; i++) {
    let largestVal = 0;
    let largestIndex = -1;
    for (const [key, value] of counts.entries()) {
      if (value > largestVal) {
        largestVal = value;
        largestIndex = key;
      }
    }
    vals.push(largestIndex);
    counts.delete(largestIndex);
  }
  return vals.reduce((acc, val) => acc * val, 1);
}

export function part2(lines: string[]) {
  let counts = new Map<number, number>();
  lines.map(Number).forEach((num) => {
    if (counts.has(num)) {
      counts.set(num, counts.get(num)! + 1);
    } else {
      counts.set(num, 1);
    }
  });
  const vals = [];
  for (let i = 0; i < 3; i++) {
    let smallestVal = Infinity;
    let smallestIndex = -1;
    for (const [key, value] of counts.entries()) {
      if (value < smallestVal) {
        smallestVal = value;
        smallestIndex = key;
      }
    }
    vals.push(smallestIndex);
    counts.delete(smallestIndex);
  }
  return vals.reduce((acc, val) => acc * val, 1);
}
