
document.getElementById("checkBtn").onclick = function () {

    let age = parseInt(document.getElementById("age").value);
    let hasTicket = document.getElementById("ticket").checked; 
    let isVIP = document.getElementById("vip").checked;      
    let day = document.getElementById("day").value;
    let result = document.getElementById("result");

    // Validate input (IF)
    if (!age || day === "") {
        result.innerText = "Please fill all fields";
        result.style.color = "orange";
        return;
    }

    //  Check main rules (IF / ELSE + LOGICAL)
    if ((age >= 18 && hasTicket) || isVIP) {

        //  Day-based message (SWITCH)
        switch (day) {
            case "0":
                result.innerText = "Sunday special! Enjoy your movie 🎬";
                break;
            case "5":
                result.innerText = "Friday night! Enjoy the show 🍿";
                break;
            default:
                result.innerText = "Welcome! Enjoy your movie 🙂";
        }

        // Style using TERNARY
        result.style.color = isVIP ? "green" : "blue";

    } else {
        result.innerText = "Entry denied ❌";
        result.style.color = "red";
    }
};

