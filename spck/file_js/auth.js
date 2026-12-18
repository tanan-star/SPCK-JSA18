

function getUsers() {
    return JSON.parse(localStorage.getItem("users")) || [];
}

function getCurrentUser() {
    return JSON.parse(localStorage.getItem("currentUser"));
}

function isLoggedIn() {
    return getCurrentUser() !== null;
}

function logout() {
    localStorage.removeItem("currentUser");
    alert("Đăng xuất thành công!");
    window.location.href = "index.html";
}

function showUserNavbar() {
    let authNav = document.getElementById("authNav");

    if (!authNav) return;

    let user = getCurrentUser();

    if (user) {
        authNav.innerHTML = `
            <div class="dropdown">
                <button class="btn btn-light dropdown-toggle"
                        type="button"
                        data-bs-toggle="dropdown">
                    👤 ${user.username}
                </button>

                <ul class="dropdown-menu dropdown-menu-end">
                    <li>
                        <button class="dropdown-item"
                                onclick="showAccountInfo()">
                            👤 Thông tin tài khoản
                        </button>
                    </li>

                    <li><hr class="dropdown-divider"></li>

                    <li>
                        <button class="dropdown-item text-danger"
                                onclick="logout()">
                            🚪 Đăng xuất
                        </button>
                    </li>
                </ul>
            </div>
        `;
    } else {
        authNav.innerHTML = `
            <a href="login.html" class="btn btn-outline-light me-2 rounded">
                Đăng nhập
            </a>

            <a href="register.html" class="btn btn-warning">
                Đăng ký
            </a>
        `;
    }
}

function showAccountInfo() {
    let user = getCurrentUser();

    if (!user) return;

    let accountName = document.getElementById("accountName");

    if (accountName) {
        accountName.textContent = user.username;
    }

    let modal = new bootstrap.Modal(
        document.getElementById("accountModal")
    );

    modal.show();
}

function initializeAdmin() {

    let users = getUsers();

    let adminExists = users.some(function(user) {
        return user.role === "admin";
    });

    if (!adminExists) {

        users.push({
            username: "admin",
            password: "Admin@123",
            role: "admin",
            locked: false
        });

        localStorage.setItem("users", JSON.stringify(users));
    }
}

initializeAdmin();