function ticketPrice() {
    let age = prompt("enterYourAge")
    let movie = prompt(" regular or 3D")
    let timeDay = prompt("matinee or evening")
    let price = 0
    switch (true) {
        case (age < 10):
            console.log(" 10");

            break;
        case (age > 10 && age < 65):
            console.log("  15");

            break;
        case (age > 65):
            console.log(" 10");

            break;
        default:
            alert("invalid age")
            break;
    }

    switch (movie) {
        case "3D":
            console.log(" price +5");
            break;

        default:
            break;
    }
    switch (timeDay) {
        case "evening":
            console.log("price +5");
            break;

        default:
            break;
    }


}
ticketPrice();
alert = ("ბილეთის ფასი არის 25 ლარი")












