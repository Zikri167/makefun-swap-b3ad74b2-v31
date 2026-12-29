f=require('fs'),d='/input/',[n]=f.readdirSync(d),f.writeFileSync(`/output/${n.slice(0,-2)}out`,(''+f.readFileSync(d+n)).replace(/([^\n])([^\n])/gu,'$2$1'))
