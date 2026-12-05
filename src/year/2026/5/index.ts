import { sumReducer } from '../../../utils/ReducerUtil';

enum ButtonTypes {
  Digit,
  Multiply,
  Divide,
  Replace,
  Octal,
  Back,
}

function createButtonFunction(str: string): (currentNumber: string) => string {
  if (str.match(/\[\d+\]/)) {
    const digit = parseInt(str.match(/\d+/)![0], 10);
    return (currentNumber: string) => {
      if (!currentNumber) return digit.toString();
      return currentNumber + digit;
    };
  } else if (str.match(/\*\d+/)) {
    const digit = parseInt(str.match(/\d+/)![0], 10);
    return (currentNumber: string) => {
      if (!currentNumber) return '0';
      return (Number(currentNumber) * digit).toString();
    };
  } else if (str.match(/\/\d+/)) {
    const digit = parseInt(str.match(/\d+/)![0], 10);
    return (currentNumber: string) => {
      if (!currentNumber) return '0';
      return Math.floor(Number(currentNumber) / digit).toString();
    };
  } else if (str.match(/\d+->\d+/)) {
    const [from, to] = str.match(/\d+/g)!;
    return (currentNumber: string) => {
      let curr = currentNumber ? currentNumber : '0';
      return curr.replaceAll(from, to);
    };
  } else if (str === '[oct]') {
    return (currentNumber: string) => {
      if (!currentNumber) return '0';
      return parseInt(currentNumber, 10).toString(8);
    };
  } else if (str === '[bksp]') {
    return (currentNumber: string) => {
      if (!currentNumber) return '0';
      return currentNumber.slice(0, -1) || '0';
    };
  }
}

function part2CreateButtonFnWrapper(
  fn: (currentNumber: string) => string,
): (currentNumber: string) => string {
  return (str) => {
    const newNum = fn(str);
    if (newNum.length > 4) {
      return str;
    }
    return newNum;
  };
}

export function part1(lines: string[]) {
  const buttonFns = lines[0].split(' ').map((str) => createButtonFunction(str));
  const btnCount = buttonFns.length;
  const permutations = [];
  for (let i = 0; i < btnCount; i++) {
    permutations.push([i]);
    for (let j = 0; j < btnCount; j++) {
      permutations.push([i, j]);
      for (let k = 0; k < btnCount; k++) {
        permutations.push([i, j, k]);
      }
    }
  }
  const results = new Set();
  for (const perm of permutations) {
    let currentNumber = '';
    for (const index of perm) {
      const fn = buttonFns[index];
      currentNumber = fn(currentNumber);
    }
    results.add(Number(currentNumber));
  }
  return [...results.values()].reduce(sumReducer);
}

export function part2(lines: string[]) {
  const buttonFns = lines[0]
    .split(' ')
    .map((str) => createButtonFunction(str))
    .map((fn) => part2CreateButtonFnWrapper(fn));
  const foundNumbers = new Set<number>();
  let checkingNumbers = new Set<number>();
  checkingNumbers.add(0);
  while (checkingNumbers.size > 0) {
    const newCheckingNumbers = new Set<number>();
    for (const num of checkingNumbers) {
      for (const fn of buttonFns) {
        const newNum = Number(fn(num.toString()));
        if (foundNumbers.has(newNum)) continue;
        foundNumbers.add(newNum);
        newCheckingNumbers.add(newNum);
      }
    }
    checkingNumbers = newCheckingNumbers;
  }
  return [...foundNumbers.values()].reduce(sumReducer);
}
