
let email = document.getElementById("email");
let rating = document.getElementById("rating");
let content = document.getElementById("content");

let submit = document.getElementById("submit");
let reset = document.getElementById("reset");
let loadFeedback = document.getElementById("feedback");

let currentUser = getCurrentUser();

if (!currentUser) {
    // Chưa đăng nhập thì không khởi tạo chức năng Feedback
} else {

    let username = currentUser.username;
    let feedbackKey = "feedbacks_" + username;

    // Lấy nhóm động vật từ URL
    let params = new URLSearchParams(window.location.search);
    let selectedGroup = params.get("group") || "";

    let feedbackTitle = document.getElementById("feedbackTitle");
    let feedbackGroup = document.getElementById("feedbackGroup");

    if (selectedGroup) {
        feedbackTitle.textContent = "📝 Feedback - " + selectedGroup;
        feedbackGroup.textContent = "Bạn đang góp ý cho nhóm: " + selectedGroup;
    }

    let feedbacks = JSON.parse(localStorage.getItem(feedbackKey)) || [];

    function saveFeedback() {
        localStorage.setItem(feedbackKey, JSON.stringify(feedbacks));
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

    function showFeedback() {

        let displayedFeedbacks = feedbacks.filter(function(item) {
            return !selectedGroup || item.group === selectedGroup;
        });

        if (displayedFeedbacks.length === 0) {
            loadFeedback.innerHTML = `
                <div class="empty-feedback text-center p-4">
                    <div style="font-size: 60px;">📭</div>
                    <h4>Chưa có Feedback nào!</h4>
                    <p>Hãy là người đầu tiên gửi góp ý nhé!</p>
                    <a href="#email" class="btn btn-success">
                        ✍️ Gửi Feedback ngay
                    </a>
                </div>
            `;
            return;
        }

        let html = "";

        displayedFeedbacks.forEach(function(item) {

            html += `
                <div class="feedback-item">

                    <div class="d-flex justify-content-between">
                        <h5 class="fw-bold text-success">
                            💬 Feedback #${item.id}
                        </h5>

                        <span class="badge bg-success">
                            ⭐ ${escapeHTML(item.rating)}
                        </span>
                    </div>

                    <p><b>Email:</b> ${escapeHTML(item.email)}</p>

                    <div class="feedback-content">
                        ${escapeHTML(item.content)}
                    </div>

                    <p class="text-secondary mt-3 mb-2">
                        🕒 ${escapeHTML(item.time)}
                    </p>

                    ${item.reply ? `
                        <div class="alert alert-success mt-3">
                            <strong>💬 Phản hồi từ Admin:</strong>
                            <p class="mb-1">${escapeHTML(item.reply)}</p>
                            <small>${escapeHTML(item.replyTime || "")}</small>
                        </div>
                    ` : ""}

                    <button class="btn btn-warning btn-sm"
                        onclick="editFeedback(${Number(item.id)})">
                        ✏️ Sửa
                    </button>

                    <button class="btn btn-danger btn-sm"
                        onclick="deleteFeedback(${Number(item.id)})">
                        🗑️ Xóa
                    </button>

                </div>
            `;
        });

        loadFeedback.innerHTML = html;
    }

    // Gửi Feedback
    submit.addEventListener("click", function() {

        if (email.value.trim() === "" || content.value.trim() === "") {
            alert("Vui lòng nhập đầy đủ thông tin!");
            return;
        }

        let newFeedback = {
            id: Date.now(),
            username: username,
            email: email.value.trim(),
            rating: rating.value,
            content: content.value.trim(),
            group: selectedGroup,
            time: new Date().toLocaleString("vi-VN"),
            reply: ""
        };

        feedbacks.push(newFeedback);
        saveFeedback();

        showFeedback();

        email.value = "";
        content.value = "";
        rating.selectedIndex = 0;

        alert("Gửi Feedback thành công!");
    });

    // Reset form
    reset.addEventListener("click", function() {
        email.value = "";
        content.value = "";
        rating.selectedIndex = 0;
    });

    // Sửa Feedback của chính User
    function editFeedback(id) {

        let index = feedbacks.findIndex(function(item) {
            return item.id === id;
        });

        if (index === -1) {
            alert("Không tìm thấy Feedback!");
            return;
        }

        let newContent = prompt(
            "Nhập nội dung Feedback mới:",
            feedbacks[index].content
        );

        if (newContent === null || newContent.trim() === "") {
            return;
        }

        feedbacks[index].content = newContent.trim();
        feedbacks[index].time = new Date().toLocaleString("vi-VN");

        saveFeedback();
        showFeedback();

        alert("Đã sửa Feedback thành công!");
    }

    // Xóa Feedback của chính User
    function deleteFeedback(id) {

        let confirmDelete = confirm("Bạn có chắc muốn xóa Feedback này?");

        if (!confirmDelete) return;

        feedbacks = feedbacks.filter(function(item) {
            return item.id !== id;
        });

        saveFeedback();
        showFeedback();

        alert("Đã xóa Feedback!");
    }

    // Cho phép gọi từ nút onclick trong HTML
    window.editFeedback = editFeedback;
    window.deleteFeedback = deleteFeedback;

    showFeedback();
}
