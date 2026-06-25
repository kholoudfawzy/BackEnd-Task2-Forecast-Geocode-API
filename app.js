request = require("request")


const forecast = require("./data1/forecast")
const geocode = require("./data1/geocode")

const locatio = process.argv[2]

geocode ( locatio , (error , data) => {
    console.log("Error: " , error),
    console.log("Data: " , data)

    forecast ( data.longitude , data.latitude , (error , data) => {
    console.log("Error: " , error),
    console.log("Data: " , data)
})
})

////////////////////////////////////////



