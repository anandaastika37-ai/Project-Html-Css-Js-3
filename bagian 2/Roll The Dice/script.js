let img = ["img/dadu_1 (1).png",
     "img/dadu_2 (1).png" ,
      "img/dadu 3 (1).jpg" ,
       "img/dadu_4 (1).png" , 
       "img/dadu_5 (1).png" ,
       "img/dadu 6 (1).jpg"];
let dice = document.querySelectorAll('img');

function roll(){
    dice.forEach((die)=>{
        die.classList.add('snake')
    })
    setTimeout(()=>{
        dice.forEach((die) => {
            die.classList.remove("snake")
        });
        let dieOnevalue = Math.floor(Math.random() * 6)
        let dieTwovalue = Math.floor(Math.random() * 6)
        document.querySelector('#dice1').setAttribute('src' , img[dieOnevalue])
        document.querySelector('#dice2').setAttribute('src' , img[dieTwovalue])
        document.querySelector('#total').innerHTML = "your roll is " + ((dieOnevalue + 1) + " & " + (dieTwovalue + 1))
    },1000);
}