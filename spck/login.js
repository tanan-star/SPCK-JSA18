let username = document.getElementById("username")
let password = document.getElementById("password")

let login = document.getElementById("login")
login.addEventListener("click",function(){
    let user = username.value.trim();
    let pass = password.value;

    if(user == "" || pass == ""){
        alert("Vui lòng nhập đầy đủ thông tin!")
    }

    let users = getUsers()

    let checkUser = users.find(function(item) {
        return item.username.toLowerCase() === user.toLowerCase()
            && item.password === pass;
    });

    if (checkUser) {

        localStorage.setItem(
            "currentUser",
            JSON.stringify({
                username: checkUser.username
            })
        );

        alert("Đăng nhập thành công!");

        window.location.href = "index.html";

    } else {

        alert("Tên đăng nhập hoặc mật khẩu không chính xác!");

    }
})