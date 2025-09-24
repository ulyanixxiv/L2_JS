function primeFactors(n){
let result = '';
  let number = n;
  let count = 0;
  while (number % 2 ===0){
    number /= 2;
    count++
  }
  if (count >0){
  result += count === 1 ? '(2)' : `(2**${count})`;
  }
for (let i = 3; i <= Math.sqrt(number); i+=2){
  count = 0;
  while (number % i ===0){
    number /= i;
    count++;
  }
  if (count > 0){
    result += count === 1 ? `(${i})` : `(${i}**${count})`;
  }
}
if (number > 1){
  result += '(' + number + ')';
}
return result
}