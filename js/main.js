// Sumbit Button
function submit() {
    // Value Get Code
    var name = document.getElementById('name').value
    var age = Number(document.getElementById('age').value)
    var departure = document.getElementById('departure').value
    var arrival = document.getElementById('arrival').value
    var profession = document.getElementById('profession').value
    // Output
    var passengername = document.getElementById('passenger_name')
    var passengerage = document.getElementById('passenger_age')
    var passengerdeparture = document.getElementById('passenger_departure')
    var passengerarrival = document.getElementById('passenger_arrival')
    var passengerprofession = document.getElementById('passenger_profession')
    var passengerfinalprice = document.getElementById('passenger_final_price')
    // Price
    var price = 0
    var price2 = 10000
    var price3 = price2 / 2
    var pkr = ' ' + 'PKR'
    var student_discount = 'student'


   if (age < 5 || age > 65) {
        passengername.innerHTML =  name
        passengerage.innerHTML =  age
        passengerdeparture.innerHTML =  departure
        passengerarrival.innerHTML =  arrival
        passengerprofession.innerHTML =  profession
        passengerfinalprice.innerHTML =  price

   } else if (age >= 5 && age <= 65 && profession === student_discount){
         passengername.innerHTML =  name
        passengerage.innerHTML =  age
        passengerdeparture.innerHTML =  departure
        passengerarrival.innerHTML =  arrival
        passengerprofession.innerHTML =  profession
        passengerfinalprice.innerHTML =  price3
   } 
    else if (age >= 5 && age <= 65){
        passengername.innerHTML =  name
        passengerage.innerHTML =  age
        passengerdeparture.innerHTML =  departure
        passengerarrival.innerHTML =  arrival
        passengerprofession.innerHTML =  profession
        passengerfinalprice.innerHTML =  price2
             
   } 
    
}
