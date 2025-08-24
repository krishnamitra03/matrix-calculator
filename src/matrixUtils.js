// Matrix utility functions

export function matMultiply(a, b) {
  const m = a.length;
  const n = b[0].length;
  const p = b.length;
  const c = Array.from({ length: m }, () => Array(n).fill(0));

  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      for (let k = 0; k < p; k++) {
        c[i][j] += a[i][k] * b[k][j];
      }
    }
  }
  return c;
}

export function transpose(a) {
  const m = a.length;
  const n = a[0].length;
  const b = Array.from({ length: n }, () => Array(m).fill(0));

  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      b[j][i] = a[i][j];
    }
  }
  return b;
}

export function matSubtract(a, b) {
  const m = a.length;
  const n = a[0].length;
  const c = Array.from({ length: m }, () => Array(n).fill(0));

  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      c[i][j] = a[i][j] - b[i][j];
    }
  }
  return c;
}

export function inverse2x2(a) {
  const det = a[0][0] * a[1][1] - a[0][1] * a[1][0];
  if (Math.abs(det) < 1e-9) {
    throw new Error("Matrix is singular and cannot be inverted.");
  }
  return [
    [a[1][1] / det, -a[0][1] / det],
    [-a[1][0] / det, a[0][0] / det],
  ];
}
