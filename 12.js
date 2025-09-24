function longest(arr, n) {
  let indexed = arr.map((str, index) => {
    return { str: str, length: str.length, index: index };
  });

  indexed.sort((a, b) => {
    if (b.length !== a.length) {
      return b.length - a.length;
    } else {
      return a.index - b.index;
    }
  });
  return indexed[n - 1].str;
}