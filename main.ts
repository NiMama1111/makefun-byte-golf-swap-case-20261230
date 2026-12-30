const fs=require("fs")
let b=fs.readFileSync(process.argv[2]);for(let i=0;i<b.length;i++){let c=b[i];if((c|32)>96&&(c|32)<123)b[i]=c^32}fs.writeFileSync(process.argv[3],b);
