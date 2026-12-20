let currentUser = getCurrentUser();

if (!currentUser || currentUser.role !== "admin") {
    alert("Bạn không có quyền truy cập trang Admin!");
    window.location.href = "login.html";
}

function showSection(sectionId, button) {

    let sections = document.querySelectorAll(".content-section");
    let buttons = document.querySelectorAll(".sidebar button");

    sections.forEach(function(section) {
        section.classList.remove("active");
    });

    buttons.forEach(function(btn) {
        btn.classList.remove("active");
    });

    document.getElementById(sectionId).classList.add("active");
    button.classList.add("active");
}

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, function(char) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[char];
    });
}

function showAllFeedback() {

    let feedbackList = document.getElementById("feedbackList");
    feedbackList.innerHTML = "";

    let found = false;

    for (let i = 0; i < localStorage.length; i++) {

        let key = localStorage.key(i);

        if (key && key.startsWith("feedbacks_")) {

            let username = key.replace("feedbacks_", "");

            let feedbacks = JSON.parse(localStorage.getItem(key)) || [];

            feedbacks.forEach(function(feedback) {

                found = true;

                feedbackList.innerHTML += `
                    <div class="card admin-card mb-3">
                        <div class="card-body">

                            <h5 class="fw-bold">
                                👤 ${escapeHTML(feedback.username || username)}
                            </h5>

                            <p class="text-secondary mb-1">
                                Email: ${escapeHTML(feedback.email)}
                            </p>

                            <p class="text-secondary mb-1">
                                Nhóm động vật: ${escapeHTML(feedback.group || "Chưa phân loại")}
                            </p>

                            <p class="mb-2">
                                ⭐ ${escapeHTML(feedback.rating)}
                            </p>

                            <div class="bg-light p-3 rounded mb-3">
                                ${escapeHTML(feedback.content)}
                            </div>

                            <small class="text-secondary">
                                ${escapeHTML(feedback.time)}
                            </small>

                            <hr>

                            ${feedback.reply ? `
                                <div class="alert alert-success">
                                    <strong>Phản hồi của Admin:</strong>
                                    <p class="mb-0">${escapeHTML(feedback.reply)}</p>
                                    <small>${escapeHTML(feedback.replyTime || "")}</small>
                                </div>
                            ` : `
                                <span class="badge bg-warning text-dark">
                                    Chưa phản hồi
                                </span>
                            `}

                            <button class="btn btn-success btn-sm mt-2"
                                onclick="replyFeedback('${encodeURIComponent(username)}', ${Number(feedback.id)})">
                                💬 Phản hồi
                            </button>

                            <button class="btn btn-danger btn-sm mt-2"
                                onclick="deleteAdminFeedback('${encodeURIComponent(username)}', ${Number(feedback.id)})">
                                🗑️ Xóa Feedback
                            </button>

                        </div>
                    </div>
                `;
            });
        }
    }

    if (!found) {
        feedbackList.innerHTML = `
            <div class="alert alert-info">
                📭 Hiện chưa có Feedback nào!
            </div>
        `;
    }
}

// Admin xóa Feedback của bất kỳ User nào
function deleteAdminFeedback(encodedUsername, feedbackId) {

    let username = decodeURIComponent(encodedUsername);
    let key = "feedbacks_" + username;

    let feedbacks = JSON.parse(localStorage.getItem(key)) || [];

    let index = feedbacks.findIndex(function(item) {
        return item.id === feedbackId;
    });

    if (index === -1) {
        alert("Không tìm thấy Feedback!");
        return;
    }

    if (!confirm("Admin có chắc muốn xóa Feedback này?")) {
        return;
    }

    feedbacks.splice(index, 1);

    localStorage.setItem(key, JSON.stringify(feedbacks));

    alert("Admin đã xóa Feedback thành công!");

    showAllFeedback();
}


function replyFeedback(username, feedbackId) {

    let key = "feedbacks_" + username;

    let feedbacks = JSON.parse(localStorage.getItem(key)) || [];

    let index = feedbacks.findIndex(function(item) {
        return item.id === feedbackId;
    });

    if (index === -1) {
        alert("Không tìm thấy Feedback!");
        return;
    }

    let reply = prompt("Nhập nội dung phản hồi:");

    if (reply === null || reply.trim() === "") {
        return;
    }

    feedbacks[index].reply = reply.trim();

    feedbacks[index].replyTime =
        new Date().toLocaleString("vi-VN");

    localStorage.setItem(key, JSON.stringify(feedbacks));

    alert("Đã gửi phản hồi thành công!");

    showAllFeedback();
}

function showAllAccounts() {

    let users = getUsers();

    let accountList = document.getElementById("accountList");

    accountList.innerHTML = "";

    if (users.length === 0) {
        accountList.innerHTML = `
            <tr>
                <td colspan="6" class="text-center">
                    Chưa có tài khoản nào!
                </td>
            </tr>
        `;
        return;
    }

    users.forEach(function(user, index) {

        let role = user.role || "user";

        let status = user.locked === true
            ? `<span class="badge bg-danger">Đã khóa</span>`
            : `<span class="badge bg-success">Hoạt động</span>`;

        let lockButton = user.locked === true
            ? `<button class="btn btn-success btn-sm"
                onclick="toggleLock('${escapeHTML(user.username)}')">
                🔓 Mở khóa
               </button>`
            : `<button class="btn btn-danger btn-sm"
                onclick="toggleLock('${escapeHTML(user.username)}')">
                🔒 Khóa
               </button>`;

        accountList.innerHTML += `
            <tr>
                <td>${index + 1}</td>

                <td>${escapeHTML(user.username)}</td>

                <td>
                    <span class="password-text" data-visible="false">••••••••</span>
                    <button class="btn btn-outline-secondary btn-sm ms-2"
                        onclick="togglePassword(this, ${index})">
                        👁️ Xem
                    </button>
                </td>

                <td>
                    ${role === "admin"
                        ? '<span class="badge bg-primary">Admin</span>'
                        : '<span class="badge bg-secondary">User</span>'}
                </td>

                <td>${status}</td>

                <td>${lockButton}</td>
            </tr>
        `;
    });
}

// Hiện / ẩn mật khẩu của một tài khoản (chỉ Admin mới xem được)
function togglePassword(button, index) {

    let users = getUsers();
    let user = users[index];

    if (!user) return;

    let text = button.parentElement.querySelector(".password-text");

    if (text.dataset.visible === "true") {
        text.textContent = "••••••••";
        text.dataset.visible = "false";
        button.textContent = "👁️ Xem";
    } else {
        text.textContent = user.password;
        text.dataset.visible = "true";
        button.textContent = "🙈 Ẩn";
    }
}

function toggleLock(username) {

    let users = getUsers();

    let index = users.findIndex(function(user) {
        return user.username === username;
    });

    if (index === -1) {
        alert("Không tìm thấy tài khoản!");
        return;
    }

    // Không cho Admin tự khóa chính mình
    if (username === currentUser.username) {
        alert("Bạn không thể khóa tài khoản đang đăng nhập!");
        return;
    }

    // Không cho khóa tài khoản Admin khác
    if (users[index].role === "admin") {
        alert("Không thể khóa tài khoản Admin!");
        return;
    }

    if (users[index].locked === true) {
        users[index].locked = false;
        alert("Đã mở khóa tài khoản!");
    } else {
        users[index].locked = true;
        alert("Đã khóa tài khoản!");
    }

    localStorage.setItem("users", JSON.stringify(users));

    showAllAccounts();
}

function logoutAdmin() {

    localStorage.removeItem("currentUser");

    alert("Đã đăng xuất Admin!");

    window.location.href = "login.html";
}

if (currentUser && currentUser.role === "admin") {
    showAllFeedback();
    showAllAccounts();
}