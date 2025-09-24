function howManyTimes(time1, time2) {
  const start = new Date(time1);
  const end = new Date(time2);
  let count = 0;

  let current = new Date(start);

  while (current < end) {
    const h = current.getHours() % 12 || 12;
    const m = current.getMinutes();
    const s = current.getSeconds();

    if (m === 0 && s < h) {
      count++;
    }
    if (m === 30 && s === 0) {
      count++;
    }
    current.setSeconds(current.getSeconds() + 1);
  }
  return count;
}