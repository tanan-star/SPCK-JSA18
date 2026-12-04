let inputName = document.getElementById("name");
let email = document.getElementById("email");
let rating = document.getElementById("rating");
let content = document.getElementById("content");

let submit = document.getElementById("submit");
let reset = document.getElementById("reset");
let loadFeedback = document.getElementById("feedback");

// Lấy tài khoản đang đăng nhập
let currentUser = getCurrentUser();

// Tạo key riêng cho từng tài khoản
let feedbackKey = "feedbacks_" + currentUser.username;

// Lấy feedback của tài khoản hiện tại
let feedbacks = JSON.parse(localStorage.getItem(feedbackKey)) || [];

function showFeedback() {

    let html = "";

    if (feedbacks.length === 0) {

        loadFeedback.innerHTML = `
            <div class="empty-feedback">
                <div style="font-size: 60px;">📭</div>
                <h4>Chưa có Feedback nào!</h4>
                <p>Hãy là người đầu tiên gửi góp ý nhé!</p>
                <a href="#name" class="btn btn-success">
                    ✍️ Gửi Feedback ngay
                </a>
            </div>
        `;

        return;
    }

    for (let i = 0; i < feedbacks.length; i++) {

        html += `
            <div class="feedback-item">

                <div class="d-flex justify-content-between">
                    <h5 class="fw-bold text-success">
                        💬 Feedback #${feedbacks[i].id}
                    </h5>

                    <span class="badge bg-success">
                        ⭐ ${feedbacks[i].rating}
                    </span>
                </div>

                <p><b>Họ tên:</b> ${feedbacks[i].name}</p>

                <p><b>Email:</b> ${feedbacks[i].email}</p>

                <div class="feedback-content">
                    ${feedbacks[i].content}
                </div>

                <p class="feedback-time mt-3 mb-0">
                    🕒 ${feedbacks[i].time}
                </p>

            </div>
        `;
    }

    loadFeedback.innerHTML = html;
}

// Gửi feedback
submit.addEventListener("click", function() {

    if (
        inputName.value.trim() === "" ||
        email.value.trim() === "" ||
        content.value.trim() === ""
    ) {
        alert("Vui lòng nhập đầy đủ thông tin!");
        return;
    }

    let newFeedback = {
        id: Date.now(),
        name: inputName.value.trim(),
        email: email.value.trim(),
        rating: rating.value,
        content: content.value.trim(),
        time: new Date().toLocaleString("vi-VN")
    };

    feedbacks.push(newFeedback);

    // Lưu vào dữ liệu riêng của tài khoản
    localStorage.setItem(
        feedbackKey,
        JSON.stringify(feedbacks)
    );

    showFeedback();

    inputName.value = "";
    email.value = "";
    content.value = "";
    rating.selectedIndex = 0;

    alert("Gửi feedback thành công!");

});

// Reset form
reset.addEventListener("click", function() {

    inputName.value = "";
    email.value = "";
    content.value = "";
    rating.selectedIndex = 0;

});

showFeedback();