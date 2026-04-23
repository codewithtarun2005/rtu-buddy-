// login.js / script.js

import { initializeApp } from "https://www.gstatic.com/firebasejs/9.6.1/firebase-app.js";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/9.6.1/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyADvrBSaRTZYZFoi0nAeesQD8mbtvZXj4M",
  authDomain: "rtu-study-buddy-app.firebaseapp.com",
  projectId: "rtu-study-buddy-app",
  storageBucket: "rtu-study-buddy-app.appspot.com",
  messagingSenderId: "300257606421",
  appId: "1:300257606421:web:383b5be3a468087f2c071c",
  measurementId: "G-30X16M5YNB"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// REGISTER FUNCTION
window.register = () => {
  const email = document.getElementById("regEmail").value;
  const password = document.getElementById("regPassword").value;
  const name = document.getElementById("fullName").value;
  const college = document.getElementById("collegeName").value;
  const semester = document.getElementById("semester").value;
  const collegeId = document.getElementById("collegeId").value;
  const idCardImage = document.getElementById("idCardImage").files[0];

  if (!email || !password || !name || !college || !semester || !collegeId || !idCardImage) {
    alert("Please fill all fields and upload your ID card.");
    return;
  }

  createUserWithEmailAndPassword(auth, email, password)
    .then(() => {
      alert("Registration successful!");
      showLogin();
    })
    .catch((error) => alert(error.message));
};

// LOGIN FUNCTION
window.login = () => {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  if (!email || !password) {
    alert("Please enter both fields.");
    return;
  }

  signInWithEmailAndPassword(auth, email, password)
    .then(() => {
      alert("Login successful!");

      document.querySelector('.login-box').style.display = 'none';
      document.querySelector('.register-box').style.display = 'none';

      const dashboard = document.getElementById('dashboard');
      dashboard.style.display = 'block';

      const user = auth.currentUser;

      dashboard.innerHTML = `
        <h2>Welcome to your Dashboard 🎓</h2>
        <p>You are logged in as: <strong>${user.email}</strong></p>

        <h3>📚 Study Menu</h3>
        <ul style="list-style: none; padding: 0;">
          <li><button onclick="alert('Syllabus clicked')">📘 Syllabus</button></li>
          <li><button onclick="alert('PYQs clicked')">📄 Previous Year Papers</button></li>
          <li><button onclick="alert('Notes clicked')">📝 Notes</button></li>
          <li><button onclick="alert('YouTube clicked')">🎥 YouTube Help</button></li>
          <li><button onclick="alert('Doubt clicked')">❓ Ask Doubt (AI)</button></li>
        </ul>
      `;
    })
    .catch((error) => alert(error.message));
};

// SWITCH TO REGISTER PAGE
window.showRegister = () => {
  document.querySelector('.login-box').style.display = 'none';
  document.querySelector('.register-box').style.display = 'block';
};

// SWITCH TO LOGIN PAGE
window.showLogin = () => {
  document.querySelector('.login-box').style.display = 'block';
  document.querySelector('.register-box').style.display = 'none';
};
