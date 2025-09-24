function whatCentury(year)
{
const yearNum = parseInt(year);
  let century = Math.ceil(yearNum / 100);
  if (century % 100 === 11 || century % 100 === 12 || century % 100 === 13)
  {
    return century + "th";
  } 
  else
  {
    const lastNum = century % 10;
    if (lastNum ==1) return century + "st";
    if (lastNum ==2) return century + "nd";
    if (lastNum ==3) return century + "rd";
    return century + "th";
    }
  }s