let startBtn = document.querySelectorAll('.StartBtn');
let cardStart = document.querySelectorAll('.start-card');
let quisContainer = document.querySelector('.thequis-container');

let currentSoal = 0;
let currentData = [];
let jawabanBenar = 0;
let score = 0 ;
let sudahJawab = false;
fetch('quis.json')
.then(res => res.json())
.then(data => {

    startBtn.forEach(btn => {
        btn.addEventListener('click', function () {

            // tentukan kategori
            if(btn.classList.contains('sains')){
                currentData = data.sains;
            }else if(btn.classList.contains('sejarah')){
                currentData = data.sejarah;
            }else if(btn.classList.contains('info')){
                currentData = data.informatika;
            }else if(btn.classList.contains('matik')){
                currentData = data.matematika;
            }

            currentSoal = 0;

            // tampilkan quiz
            cardStart.forEach(card => card.classList.add('hidden'));
            quisContainer.classList.add('muncul');

            renderSoal();
        });
    });

    // fungsi render soal
    function renderSoal(){
        sudahJawab = false;
        let soal = currentData[currentSoal];

        quisContainer.innerHTML = `
            <div class="card-quis">
                <h1>${soal.pertanyaan}</h1>
                <div class="poin">
                    <p>Poin : 10</p>
                    <p>Soal - ${currentSoal + 1}</p>
                </div>
                <div class="anwser">
                    <h4>a. ${soal.pilihan.a}</h4>
                    <h4>b. ${soal.pilihan.b}</h4>
                    <h4>c. ${soal.pilihan.c}</h4>
                    <h4>d. ${soal.pilihan.d}</h4>
                </div>
                <button class="next">Next</button>
            </div>
        `;
    }

    quisContainer.addEventListener('click', function(e){
        let answer = e.target.closest('.anwser h4');

        if(answer && !sudahJawab){

            sudahJawab = true;

            let pilihan = answer.textContent[0];

            if(pilihan == currentData[currentSoal].jawaban){
                answer.classList.add('correct-answer');
                score++ ;
            }else{
                answer.classList.add('wrong-answer');

                // tandai jawaban benar
                let semuaJawaban = document.querySelectorAll('.anwser h4');
                semuaJawaban.forEach(j => {
                    if(j.textContent[0] == currentData[currentSoal].jawaban){
                        j.classList.add('correct-answer');
                    }
                });
            }

            // console.log('Score:', score * 10);
        }
    });
    // EVENT DELEGATION (WAJIB untuk element dinamis)
    quisContainer.addEventListener('click', function(e){
        if(e.target.classList.contains('next')){
            currentSoal++;

            if(currentSoal < currentData.length){
                renderSoal();
            }else{
            let nilai = score * 10
            let kataKata = '';
            if(nilai >= 80){
                kataKata = 'kamu sangat hebat'
            }
            else if(nilai >= 50){
                kataKata = 'kamu lumayan pintar'
            }
            else{
                kataKata = 'belajar lagi ya'
            }
            quisContainer.innerHTML = `<div class="result" >
                <h2>Quis selesai</h2>
                <h4>kamu mendapatkan ${score * 10} poin</h4>
                <h1>${kataKata}</h1>
                <div class="button">
                <button><i class="fa-solid fa-check"></i>Done</button>
                </div>
            </div>`;

            }
        }
    });

    quisContainer.addEventListener('click' , function(e){
        let done = e.target.closest('.button button')
        if(done){
            quisContainer.classList.remove('muncul')
            cardStart.forEach(card => {card.classList.remove('hidden')})
        }
    })
        quisContainer.addEventListener('click' , function(e){
        let done = e.target.closest('.button button')
        if(done){
            quisContainer.classList.remove('muncul')
            cardStart.forEach(card => {card.classList.remove('hidden')})
        }
    })

});



