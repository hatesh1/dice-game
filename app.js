let isMusicPlaying = false
function roll(type) {

    const bgMusic = document.getElementById("bg-music");
    if (!isMusicPlaying) {
        bgMusic.volume = 0.3; // Volume halka rakha hai taake dice ki awaz saaf aaye
        bgMusic.play();
        isMusicPlaying = true;
    }


    const audio = document.getElementById("dice-audio")
    audio.currentTime = 0
    audio.play()
    
    
    if (type === 1 || type === 'both') {
        animateAndRoll('dice1')
    }

    if (type === 2 || type === 'both') {
        animateAndRoll('dice2')
    }
}

function animateAndRoll(elementId) {
    const diceElement = document.getElementById(elementId)
    
    // Animation shuru
    diceElement.classList.add('rolling')
    
    setTimeout(() => {
        let num = Math.floor(Math.random() * 6) + 1
        let iconHTML = ""

        if (num === 1) {
            iconHTML = '<i class="fa-solid fa-dice-one"></i>'
            console.log(num)
        } else if (num === 2) {
            iconHTML = '<i class="fa-solid fa-dice-two"></i>'
            console.log(num)
        } else if (num === 3) {
            iconHTML = '<i class="fa-solid fa-dice-three"></i>'
            console.log(num)
        } else if (num === 4) {
            iconHTML = '<i class="fa-solid fa-dice-four"></i>'
            console.log(num)
        } else if (num === 5) {
            iconHTML = '<i class="fa-solid fa-dice-five"></i>'
            console.log(num)
        } else if (num === 6) {
            iconHTML = '<i class="fa-solid fa-dice-six"></i>'
            console.log(num)
        }

        // HTML update
        diceElement.innerHTML = iconHTML
        
        // Animation end
        diceElement.classList.remove('rolling')
        
        if(num === 6) {
            Swal.fire({
                title: 'Jackpot!',
                text: 'Hatesh, you got a Six!',
                icon: 'success',
                timer: 1500,
                showConfirmButton: false
            })
        }
    }, 500) 
}


        
// console.log("JavaScript is running....")

// function dice(){

//     let result = document.querySelector('.result')
//     let num = Math.round(Math.random() * 6)


//     if(num == 1){
//         // result.innerHTML = '<i class="fa-solid fa-dice-one"></i>'

//         console.log(num)
//     } else if (num == 2) {
//         result.innerHTML = `<i class="fa-solid fa-dice-two"></i>`
//         console.log(num)
//     } else if (num == 3) {
//         result.innerHTML = `<i class="fa-solid fa-dice-three"></i>`
//         console.log(num)
//     } else if (num == 4) {
//         result.innerHTML = `<i class="fa-solid fa-dice-four"></i>`
//         console.log(num)
//     } else if (num == 5) {
//         result.innerHTML = `<i class="fa-solid fa-dice-five"></i>`
//         console.log(num)
//     } else if (num == 6) {
//         result.innerHTML = `<i class="fa-solid fa-dice-six"></i>`
//         console.log(num)
//     }
    
//     document.querySelector(".dice-audio").play()

// }