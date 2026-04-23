fetch('DataMember.json')
.then(res => res.json())
.then(data => {
    let dataMember = data.Member
    let memberPage = document.getElementById('pageMember')
    let container = '';
    dataMember.forEach(respone =>{

        let status = ''
        if(respone.status == 'VIP'){
            status = 'VIP'
        }else if(respone.status == 'elit'){
            status = 'elit'
        }else if(respone.status == 'pro'){
            status = 'pro'
        }


        container += `<div class="card-profil">
                <div class="img-profil ${status}">
                    <img src="${respone.foto}" alt="" width="100px">
                    <h3>${respone.umur}</h3>
                </div>
                <div class="about-member">
                    <h2>${respone.nama}</h2>
                    <h6>${respone.email}</h6>
                    <h4><i class="fa-solid fa-map-location-dot"></i>${respone.negara}</h4>
                    <h5><i class="fa-solid fa-user-tie"></i>${respone.keahlian}</h5>
                    
                </div>
                <div class="interation">
                    <button>Selengkapnya</button>
                    <button>Follow</button>
                    <i class="fa-regular fa-thumbs-up"></i>
                    <i class="fa-regular fa-bookmark"></i>
                    <i class="fa-regular fa-comment-dots"></i>
                </div>
            </div>`

            
    })

    memberPage.innerHTML = container
})