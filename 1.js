function hasTwoCubeSums(n) {
if (n <= 0) return false;
  const pairs = [];
  for (let a=1; a*a*a<n;a++)
    {
      const bCubed = n - a *a *a;
      const b = Math.round(Math.cbrt(bCubed));
      if (b>0 && b*b*b === bCubed && a!==b){
        const pair = [Math.min(a,b),Math.max(a,b)];
        let isNewPair = true;
        for (let i = 0; i < pairs.length; i++){
          if(pairs[i][0] === pair [0] && pairs[i][1]=== pair[1]){
            isNewPair=false;
            break;
          }
        }
        if (isNewPair){
          pairs.push(pair);
        }
      }
    }
  return pairs.length >= 2;
}
