const listForm = document.getElementById("list-form");
const nameElement = document.getElementById("inp-name");
const userElement = document.getElementById("inp-user");
const passwordElement = document.getElementById("inp-password");
const rePasswordElement = document.getElementById("inp-rePassword");

listForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const fullname = nameElement.value.trim();
    const username = userElement.value.trim();
    const password = passwordElement.value.trim();
    const confirmPassword = rePasswordElement.value.trim();

    if (!fullname || !username || !password || !confirmPassword) {
        alert("Vui lòng nhập đầy đủ tất cả các trường.");
        return;
    }

    if (username.length < 4) {
        alert("Tên đăng nhập phải có ít nhất 4 ký tự.");
        return;
    }

    if (password.length < 6) {
        alert("Mật khẩu phải có ít nhất 6 ký tự.");
        return;
    }

    if (password !== confirmPassword) {
        alert("Mật khẩu và xác nhận mật khẩu không khớp.");
        return;
    }

    const storedUsers = localStorage.getItem("users");
    const users = storedUsers ? JSON.parse(storedUsers) : [];

    const newUser = {
        fullname: fullname,
        username: username,
        password: password,
    };

    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));

    alert("Đăng ký thành công!");
    listForm.reset();
});