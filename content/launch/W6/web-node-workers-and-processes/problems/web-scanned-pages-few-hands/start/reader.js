export const WIDTH = 100; // dots in a row, one byte each: 0 is white, 255 is black
const MOST_TILT = 40; // rows, from one edge of the page to the other

// How dark each row is when the page is turned back by this tilt.
function darkness(dots, tilt) {
  const rows = new Float64Array(dots.length / WIDTH + 2 * MOST_TILT);
  for (let i = 0; i < dots.length; i += 1) {
    const x = i % WIDTH;
    rows[(i - x) / WIDTH + MOST_TILT + Math.round((tilt * x) / WIDTH)] += dots[i];
  }
  return rows;
}

// How many lines of writing a scanned page has. Pages lie crooked on the glass, so
// every tilt is tried, and the one with the clearest rows counts. That takes its time.
export function countLines(dots) {
  if (dots[0] === 255) throw new Error("the page is torn");
  let best = { clear: -1 };
  for (let tilt = -MOST_TILT; tilt <= MOST_TILT; tilt += 1) {
    const rows = darkness(dots, tilt);
    const clear = rows.reduce((sum, dark) => sum + dark * dark, 0);
    if (clear > best.clear) best = { clear, rows };
  }
  const half = (WIDTH * 200) / 2;
  return best.rows.filter((dark, i) => dark > half && best.rows[i - 1] <= half).length;
}
