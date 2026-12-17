[,,b='',...t]=process.argv;r='';for(i=0;b[i];i++)for(j=i+r.length+1;j<=b.length&&(p=b.slice(i,j),t.every(s=>s.includes(p)));j++)r=p;console.log(r)

