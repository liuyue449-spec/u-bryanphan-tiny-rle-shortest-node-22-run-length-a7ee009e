import f from"fs"
let a="/input/",i=f.readdirSync(a)[0]
f.writeFileSync("/output/"+i,(f.readFileSync(a+i)+"").replace(/^\d+\n/,"").replace(/(.)\1*/g,(m,c)=>m.length+c))
