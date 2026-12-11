const{readdirSync:r,readFileSync:f,writeFileSync:w,mkdirSync:m}=require("fs"),I="/input",O="/output",d=r(I).sort()[0],a=f(I+"/"+d,"utf8").split("\n");
m(O,{recursive:!0});w(O+"/"+d.slice(0,-2)+"out",a.slice(1).map(s=>s.replace(/(.)\1*/g,(x,c)=>x.length+c)).join("\n"))
