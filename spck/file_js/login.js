
let username = document.getElementById("username");
let password = document.getElementById("password");

let login = document.getElementById("login");

login.addEventListener("click", function() {

    let user = username.value.trim();
    let pass = password.value;

    if (user === "" || pass === "") {
        alert("Vui lòng nhập đầy đủ thông tin!");
        return;
    }

    let users = getUsers();

    let checkUser = users.find(function(item) {
        return item.username.toLowerCase() === user.toLowerCase()
            && item.password === pass;
    });

    if (!checkUser) {
        alert("Tên đăng nhập hoặc mật khẩu không chính xác!");
        return;
    }

    if (checkUser.locked === true) {
        alert("🔒 Tài khoản của bạn đã bị khóa!");
        return;
    }

    localStorage.setItem("currentUser", JSON.stringify({
        username: checkUser.username,
        role: checkUser.role || "user"
    }));

    alert("Đăng nhập thành công!");

    if (checkUser.role === "admin") {
        window.location.href = "admin.html";
    } else {
        window.location.href = "index.html";
    }

});
