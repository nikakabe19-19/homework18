let promptAge = prompt("your age")
let promptMovie = prompt("regular or 3D")
let promptTimoOfDay = prompt(" matinee or evening")
let price = 0
let ticketPrice = function (age, movie, timeOfDay) {
    if (age < 10) {
        price = 5

    } else if (age >= 10 && age < 65) {
        price = 15
    }
    else {
        (age > 65)
        price = 10
    }
    if (movie === "3D") {
        price = price + 5
    }

    if (timeOfDay === "evening") {
        price = price + 5
    }
    return `თქვენი ბილეთის ფასი არის ${price} ლარი`

}
console.log(ticketPrice(promptAge, promptMovie, promptTimoOfDay));


