const button = document.querySelector("button")
button.addEventListener("click",showCity)
function showCity(){
    
     const input = document.getElementById("input")
     const city = input.options[input.selectedIndex].value
     let population = 0, literacyrate = 0, language = ""
     switch(city){
          case 'bengaluru':
               population=846523
               literacyrate=88.88
               language='kannada'
               break

               case 'chennai':
               population=846523
               literacyrate=77.77
               language='tamil'
               break

               case 'mumbai':
               population=846523
               literacyrate=66.66
               language='hindi'
               break

               case 'hyderabad':
               population=846523
               literacyrate=55.55
               language='telugu'
               break
     }
     let text = `The Indian city of ${city} has a population of ${population}. Language spoken is ${language} and literacy rate is ${literacyrate}%.`;
   console.log(text);
   
     let resultdiv=document.createElement("div")
   resultdiv.id="result"
   document.getElementById("wrapper").appendChild(resultdiv)
}
