function expandedForm(num) {
const numStr = num.toString();
  const parts = [];
  
  for ( let i = 0; i < numStr.length; i++){
    const digit = parseInt(numStr[i]);
    if (digit !== 0){
      const zeros = '0'.repeat(numStr.length - i -1);
      parts.push(digit + zeros);
    }
  }
  return parts.join(' + ');
}