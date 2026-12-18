
let animals = [];

fetch("animal.json")
.then(function(response) {
    return response.json();
})
.then(function(data) {
    animals = data;
    showGroups();
})
.catch(function(error) {
    console.log("Lỗi tải dữ liệu:", error);
});

let animalList = document.getElementById("animal-list");

function showGroups() {

    let groups = [
        "Động vật có vú",
        "Cá",
        "Chim",
        "Bò sát",
        "Côn trùng"
    ];

    let htmlContent = "";

    groups.forEach(function(group) {

        // Lấy các loài thuộc nhóm hiện tại
        let groupAnimals = animals.filter(function(animal) {
            return animal.group === group;
        });

        // Nếu nhóm không có động vật thì bỏ qua
        if (groupAnimals.length === 0) {
            return;
        }

        // Xác định đường dẫn trang riêng của từng nhóm
        let link = "";

        if (group === "Động vật có vú") {
            link = "animal_group/mammals.html";
        }
        else if (group === "Cá") {
            link = "animal_group/fish.html";
        }
        else if (group === "Chim") {
            link = "animal_group/bird.html";
        }
        else if (group === "Bò sát") {
            link = "animal_group/reptilia.html";
        }
        else if ( group === "Côn trùng") {
            link = "animal_group/insect.html"
        }

        // Lấy ảnh của loài đầu tiên làm ảnh đại diện
        let image = groupAnimals[0].image;

        htmlContent += `
            <div class="col-12 col-md-4">
                <div class="card group-card h-100 shadow">
                    <div class="group-image">
                        <img src="${image}" class="card-img-top" alt="${group}">
                    </div>

                    <div class="card-body text-center">
                        <h5 class="card-title fw-bold">${group}</h5>

                        <p class="card-text">
                            Khám phá ${groupAnimals.length}
                            loài động vật thuộc nhóm này.
                        </p>

                        <a href="${link}" class="btn btn-outline-success">
                            Khám phá ngay
                        </a>
                    </div>
                </div>
            </div>
        `;
    });

    animalList.innerHTML = htmlContent;
}
