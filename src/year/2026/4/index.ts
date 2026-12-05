import { sumReducer } from '../../../utils/ReducerUtil';

function allowed(rep: string, needed: string) {
  const repCount = Math.ceil(needed.length / rep.length);
  const repeated = rep.repeat(repCount).substring(0, needed.length);
  if (
    repeated.split('').every((c, i) => needed[i] === '?' || c === needed[i])
  ) {
    return true;
  }
  return false;
}

const colors = ['r', 'o', 'y', 'g', 'b', 'v'];

export function part1(lines: string[]) {
  return lines
    .map((needed) => {
      const colorsUsed = new Set(needed.split('').filter((c) => c !== '?'));
      if (colorsUsed.size === 0) {
        return 1;
      }
      let rep = '';
      for (let i = 0; i < needed.length; i++) {
        if (needed[i] !== '?') {
          rep += needed[i];
          if (allowed(rep, needed)) {
            return rep.length;
          }
        } else {
          break;
        }
      }
      if (rep.length && allowed(rep, needed)) {
        return rep.length;
      }
      let testStrs = [rep];
      for (let count = 1; count <= needed.length - rep.length; count++) {
        testStrs = [...colorsUsed.values()]
          .map((c) => {
            return testStrs.map((s) => s + c);
          })
          .reduce((acc, val) => [...acc, ...val], []);
        if (testStrs.some((t) => allowed(t, needed))) {
          return testStrs[0].length;
        }
      }
      return rep.length;
    })
    .reduce(sumReducer, 0);
}

function isPotentialLength(startStr: string, qCount: number, needed: string) {
  const rep = startStr + '?'.repeat(qCount);
  const fails = needed.split('').some((c, i) => {
    const repIndex = i % rep.length;
    if (c !== '?' && rep[repIndex] !== '?' && c !== rep[repIndex]) {
      return true;
    }
  });
  return !fails;
}

export function part2(lines: string[]) {
  const barcode = lines.join('');
  for (let i = 2; i < barcode.length; i++) {
    const testStr = barcode.substring(0, i);
    if (isPotentialLength(testStr, 0, barcode)) {
      return i;
    }
  }
  return 0;
}
