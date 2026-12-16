const fs = require('fs')
const path = require("path")

function readJsonfile(){
  // console.log( path.dirname(__filename,"data.json"))
  const josnfilePath=  path.join(__dirname,"data.json")
  console.log(josnfilePath)
  const jsondata= fs.readFileSync(josnfilePath,'utf-8')
  const data= JSON.parse(jsondata) // parse to convert the json formate string to usable js object
  console.log(data)
  console.log(data.name)
  console.log(data.skills)
  console.log(data.skills[1])



}

readJsonfile()