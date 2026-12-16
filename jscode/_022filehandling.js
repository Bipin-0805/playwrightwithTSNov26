const fs = require('fs')
const path = require("path")

function readJsonfile(){
  // console.log( path.dirname(__filename,"data.json"))
  const josnfilePath=  path.join(__dirname,"data.json")
  const jsondata= fs.readFileSync(josnfilePath,'utf-8')
  const data= JSON.parse(jsondata) // parse to convert the json formate string to usable js object
  console.log(data)
  console.log(data.name)
  console.log(data.skills)
  console.log(data.skills[1])



}

function readenvfile(filename='.env'){
     const envfilepath=  path.join(__dirname,filename)
     const envdata=  fs.readFileSync(envfilepath,'utf-8')
     const envvariables={}
     const lines=  envdata.split('\n')
     console.log(lines)
     for(let i=0; i<lines.length; i++){
        const line = lines[i].trim()
        if(line && ! line.startsWith("#")){
            const part = line.split("=")
            const key = part[0].trim()
            const value = part.slice(1).join("=").trim()
            envvariables[key]=value
        }
     }
    return envvariables;
}
function readenvValue(key, filename ='.env'){
    const envData = readenvfile(filename)
    return envData[key]
}
console.log(readenvValue('BASE_URL'))