function showSignup() {
    document.getElementById("signupBox").style.display = "block";
    document.getElementById("loginBox").style.display = "none";
}

function showLogin() {
    document.getElementById("signupBox").style.display = "none";
    document.getElementById("loginBox").style.display = "block";
}

// Store data temporarily using localStorage
function signup() {
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    let user = { name, email, password };

    localStorage.setItem("dietUser", JSON.stringify(user));
    alert("Account Created!");
}

function login() {
    const loginEmail = document.getElementById("loginEmail").value;
    const loginPassword = document.getElementById("loginPassword").value;

    let storedUser = JSON.parse(localStorage.getItem("dietUser"));

    if (!storedUser) {
        alert("No account found!");
        return;
    }

    if (loginEmail === storedUser.email && loginPassword === storedUser.password) {
        alert("Login Successful!");
        window.location.href = "userinfo.html"; // next page
    } else {
        alert("Invalid Email or Password");
    }
}
/*this is for second page user info*/
function saveUserInfo() {
    const age = document.getElementById("age").value;
    const gender = document.getElementById("gender").value;
    const height = document.getElementById("height").value;
    const weight = document.getElementById("weight").value;
    const activity = document.getElementById("activity").value;
    const goal = document.getElementById("goal").value;

    if(!age || !gender || !height || !weight || !activity || !goal){
        alert("Please fill all fields!");
        return;
    }

    const userInfo = { age, gender, height, weight, activity, goal };

    localStorage.setItem("dietUserInfo", JSON.stringify(userInfo));

    alert("Information Saved!");
    window.location.href = "food.html";  // next page
}
