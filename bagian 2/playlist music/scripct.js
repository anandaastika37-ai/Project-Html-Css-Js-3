let currentMusic = null;
let currentBtn = null;
let currentIndex = 0;

fetch('data.json')
.then(res => res.json())
.then(data => {

    let musicPage = document.getElementById('musicPage')
    let card = '';

    // 1️⃣ render HTML
    data.musik.forEach(response =>{
        card += `
        
 <div class="card-music">
                <div class="thumnail">
                    <img src="picture/${response.thum}" alt="">
                </div>
                <div class="deskiption">
                    <h2>${response.judul}</h2>
                    <h4>${response.artis}</h4>
                </div>
                <div class="interaksi">
                    <button><i class="fa-regular fa-thumbs-up"></i>Like</button>
                    <button><i class="fa-regular fa-comment-dots"></i>Comment</button>
                    <button><i class="fa-regular fa-bookmark"></i>Save</button>
                    <button><i class="fa-regular fa-share-from-square"></i>Share</button>
                </div>
                <div class="audio">
                    <audio src="${response.file}" class="music"></audio>
                    <input type="range" class="progress" value="0">
                    <div class="control">
                        <button><i class="fa-solid fa-backward-fast back" ></i></button>
                        <button><i class="fa-solid fa-play play"></i></button>
                        <button><i class="fa-solid fa-forward-fast next"></i></button>
                    </div>
                </div>
            </div> `
    })

    musicPage.innerHTML = card;

    let cards = document.querySelectorAll('.card-music');

    // 2️⃣ pasang event
    cards.forEach((card, index) =>{

        let playBtn = card.querySelector('.play')
        let progres = card.querySelector('.progress')
        let Music = card.querySelector('.music')
        let next = card.querySelector('.next')
        let back = card.querySelector('.back')

        // ▶️ PLAY
        playBtn.onclick = function(){

            if(currentMusic && currentMusic !== Music){
                currentMusic.pause();
                currentBtn.classList.replace('fa-pause','fa-play');
            }

            if(Music.paused){
                Music.play();
                playBtn.classList.replace('fa-play','fa-pause');

                currentMusic = Music;
                currentBtn = playBtn;
                currentIndex = index;

            }else{
                Music.pause()
                playBtn.classList.replace('fa-pause','fa-play');

                currentMusic = null;
                currentBtn = null;
            }
        }

        // ⏭️ NEXT
        next.onclick = () =>{
            playByIndex(index + 1)
        }

        // ⏮️ BACK
        back.onclick = () =>{
            playByIndex(index - 1)
        }

        // progress
        Music.ontimeupdate = () => {
            if(Music.duration){
                let value = (Music.currentTime / Music.duration) * 100;
                progres.value = value;
            }
        };

        progres.oninput = () => {
            Music.currentTime = (progres.value / 100) * Music.duration;
        };

        // auto next
        Music.onended = () => {
            playByIndex(currentIndex + 1)
        }
    })

    // 🔥 GLOBAL FUNCTION
    function playByIndex(i){
        let cardsArr = document.querySelectorAll('.card-music')

        if(i < 0) i = cardsArr.length - 1;
        if(i >= cardsArr.length) i = 0;

        let card = cardsArr[i];
        let Music = card.querySelector('.music');
        let playBtn = card.querySelector('.play');

        if(currentMusic){
            currentMusic.pause();
            currentBtn.classList.replace('fa-pause','fa-play');
        }

        Music.play();
        playBtn.classList.replace('fa-play','fa-pause');

        currentMusic = Music;
        currentBtn = playBtn;
        currentIndex = i;
    }
})



