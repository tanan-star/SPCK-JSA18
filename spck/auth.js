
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
            <li class="nav-item dropdown">
                <button class="btn btn-success dropdown-toggle text-white"
                    data-bs-toggle="dropdown">
                    👤 ${user.username}
                </button>

                <ul class="dropdown-menu dropdown-menu-end">
                    <li>
                        <span class="dropdown-item-text">
                            Xin chào, ${user.username}!
                        </span>
                    </li>
                    <li><hr class="dropdown-divider"></li>
                    <li>
                        <button class="dropdown-item text-danger"
                            onclick="logout()">
                            🚪 Đăng xuất
                        </button>
                    </li>
                </ul>
            </li>
        `;

    } else {

        authNav.innerHTML = `
            <li class="nav-item">
                <a href="login.html"
                    class="btn btn-outline-light me-2">
                    🔑 Đăng nhập
                </a>
            </li>

            <li class="nav-item">
                <a href="register.html"
                    class="btn btn-warning">
                    📝 Đăng ký
                </a>
            </li>
        `;
    }}