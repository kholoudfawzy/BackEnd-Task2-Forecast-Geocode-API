const request = require("request")

const forecast = (latitude , longitude , callback) => {
    const forecastUrl = "http://api.weatherapi.com/v1/current.json?key=cda3d5f5dc65413aa42203308261106&q=" + latitude + "," + longitude + "&aqi=no"

    request({url : forecastUrl , json: true} , (error, response)=> {
        if (error) {
            callback ( "Unable to connect weather Api service" , undefined)
        } else if (response.body.error) {
            callback(response.body.error.message , undefined)
        } else {
            callback ( undefined , response.body.location.name + " it is : " + response.body.current.condition.text + " & its temprature is : " + response.body.current.temp_c )
        }
    })

 }

 module.exports = forecast