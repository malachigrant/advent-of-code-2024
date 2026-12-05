import { sumReducer } from '../../../utils/ReducerUtil';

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

function findNumbers(lines: string[], isPart2: boolean): number {
  const buttonFns = lines[0]
    .split(' ')
    .map((str) => createButtonFunction(str))
    .map((fn) => {
      if (isPart2) {
        return part2CreateButtonFnWrapper(fn);
      }
      return fn;
    });
  const foundNumbers = new Set<number>();
  let checkingNumbers = new Set<number>();
  checkingNumbers.add(0);
  let i = 0;
  while ((isPart2 && checkingNumbers.size > 0) || (i < 3 && !isPart2)) {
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
    i++;
  }
  return [...foundNumbers.values()].reduce(sumReducer);
}

export function part1(lines: string[]) {
  return findNumbers(lines, false);
}

export function part2(lines: string[]) {
  return findNumbers(lines, true);
}
