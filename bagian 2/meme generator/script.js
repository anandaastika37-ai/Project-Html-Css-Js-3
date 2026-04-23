let meme = document.getElementById('meme');
let title = document.getElementById("title");
let button = document.getElementById('generate');
let url = " https://meme-api.com/gimme/";
let subreddits = ['catmemes', 'wholesmemes','dogmemes', "me_irl"];

let getMeme = function(){
    let randomsubReddit = subreddits[Math.floor(Math.random() * subreddits.length)];
    fetch(`${url}${randomsubReddit}`)
    .then(res => res.json())
    .then(data => {
        let memeImg = new Image();
        memeImg.onload = () => {
            meme.src = data.url;
            title.innerHTML = data.title
        }
        meme.src = data.url;
        title.innerHTML = data.title
    })
    
}

button.addEventListener('click' , getMeme)
window.addEventListener('load',getMeme)