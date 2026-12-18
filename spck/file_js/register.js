let username = document.getElementById("username")
let password = document.getElementById("password")
let confirmPassword = document.getElementById("confirmPassword")

let register = document.getElementById("register")

register.addEventListener("click",function(){
    let user = username.value.trim();
    let pass = password.value;
    let confirmPass = confirmPassword.value;

    if(user == "" || pass == "" || confirmPass == ""){
        alert("Vui lòng nhập đầy đủ thông tin!")
        return
    }

    if(pass.length < 8 ){
        alert("Mật khẩu phải có ít nhất 8 kí tự!")
        return
    }

    if(pass != confirmPass){
        alert("Mật khẩu không khớp!")
        return
    }

    let users = getUsers();

    let checkUser = users.find(function(item) {
        return item.username.toLowerCase() === user.toLowerCase();
    });

    if (checkUser) {
        alert("Tên đăng nhập đã tồn tại!");
        return;
    }

    let newUser = {
        username: user,
        password: pass,
        locked: false,
        role: "user"
    };

    users.push(newUser);

    localStorage.setItem("users", JSON.stringify(users));

    alert("Đăng ký thành công! Hãy đăng nhập.");

    window.location.href = "login.html";
})