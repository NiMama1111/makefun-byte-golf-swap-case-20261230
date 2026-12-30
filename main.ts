const fs=require("fs");let b=fs.readFileSync(process.argv[2]);for(let i=0;i<b.length;i++){let c=b[i];if((c>=65&&c<=90)||(c>=97&&c<=122))b[i]=c^32}fs.writeFileSync(process.argv[3],b);

