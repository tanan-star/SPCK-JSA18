let animals = [];

fetch("animal.json")
.then(response => response.json())
.then(data => {
    animals = data;
    showAnimal();
});

let loadAnimal = document.getElementById("animal-list");

function showAnimal() {
    let htmlContent = "";

    let groups = [
        {id:"mammal",name:"Động vật có vú"},
        {id:"fish",name:"Cá"},
        {id:"bird",name:"Chim"}
    ];

    for (let i = 0; i < groups.length; i++) {

        htmlContent += `
            <div class="container mt-4">
                <h3 id="${groups.id[i]}">${groups.name[i]}</h3>
                <div class="row">
        `;

        for (let j = 0; j < animals.length; j++) {

            if (animals[j].group == groups[i].name || animals[j].group == groups[i].id) {

                htmlContent += `
                    <div class="col-md-4 mb-3" data-aos="fade-up" data-aos-duration="1500">
                        <div class="card">
                            <img src="${animals[j].image}" class="card-img-top">

                            <div class="card-body">
                                <h5 class="fw-semibold">${animals[j].name}</h5>
                                <p>${animals[j].description}</p>
                                <a href="${animals[j].link}" class="btn btn-outline-success mt-auto">
                                    Xem chi tiết
                                </a>
                            </div>
                        </div>
                    </div>
                `;
            }
        }

        htmlContent += `
                </div>
            </div>
        `;
    }

    loadAnimal.innerHTML = htmlContent;
}