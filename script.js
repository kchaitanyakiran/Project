document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("loginForm");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const username = document.getElementById("username").value.trim();
      const password = document.getElementById("password").value.trim();
      const role = document.getElementById("role").value;
      if (!username || !password || !role) {
        alert("Please fill all fields!");
        return;
      }
      localStorage.setItem("username", username);
      localStorage.setItem("role", role);
      redirectToDashboard(role);
    });
  }

  const userName = document.getElementById("userName");
  if (userName) userName.textContent = localStorage.getItem("username") || "User";
});

function demoLogin(role) {
  localStorage.setItem("username", role + "_demo");
  localStorage.setItem("role", role);
  redirectToDashboard(role);
}

function redirectToDashboard(role) {
  if (role === "admin") window.location.href = "admin.html";
  else if (role === "teacher") window.location.href = "teacher.html";
  else if (role === "student") window.location.href = "student.html";
}

function logout() {
  localStorage.clear();
  window.location.href = "index.html";
}

function loadPage(role, page) {
  const content = document.getElementById("content");
  if (!content) return;

  if (role === "admin") {
    if (page === "students")
      content.innerHTML = `<h1>Students</h1><table class='data-table'><tr><th>Name</th><th>Class</th><th>Achievements</th></tr><tr><td>Emma</td><td>10</td><td>5</td></tr><tr><td>David</td><td>9</td><td>3</td></tr></table>`;
    else if (page === "achievements")
      content.innerHTML = `<h1>Achievements</h1><p>Manage student achievements here.</p>`;
    else if (page === "analytics")
      content.innerHTML = `<h1>Analytics</h1><p>Achievement trends and reports.</p>`;
    else if (page === "settings")
      content.innerHTML = `<h1>Settings</h1><p>Admin configuration options.</p>`;
    else if (page === "salary")
      content.innerHTML = `<h1>Teachers</h1><p>Manage teacher information and salaries.</p>`;
    else if (page === "payments")
      content.innerHTML = `<h1>Students</h1><p>Manage student payments and fees.</p>`;
    else if (page === "reports")
      content.innerHTML = `<h1>Reports</h1><p>Generate and view system reports.</p>`;
    else if (page === "dashboard")
      content.innerHTML = `<h1>Dashboard</h1><p>Overview of system statistics.</p>`;
    else
      content.innerHTML = `<h1>Admin Dashboard</h1><p>Welcome back, ${localStorage.getItem("username")}!</p>`;
  }

  if (role === "teacher") {
    if (page === "students")
      content.innerHTML = `<h1>My Students</h1><table class='data-table'><tr><th>Name</th><th>Class</th></tr><tr><td>Alex</td><td>10A</td></tr><tr><td>Sophia</td><td>10B</td></tr></table>`;
    else if (page === "achievements")
      content.innerHTML = `<h1>Achievements</h1><p>Review student achievements.</p>`;
    else if (page === "analytics")
      content.innerHTML = `<h1>Analytics</h1><p>Track student performance.</p>`;
    else if (page === "settings")
      content.innerHTML = `<h1>Settings</h1><p>Teacher preferences and settings.</p>`;
    else if (page === "gradebook")
      content.innerHTML = `<h1>Gradebook</h1><p>Manage student grades here.</p>`;
    else if (page === "attendance")
      content.innerHTML = `<h1>Attendance</h1><p>Track student attendance records.</p>`;
    else if (page === "assignments")
      content.innerHTML = `<h1>Assignments</h1><p>Create and manage student assignments.</p>`;
    else
      content.innerHTML = `<h1>Teacher Dashboard</h1><p>Welcome, ${localStorage.getItem("username")}!</p>`;
  }

  if (role === "student") {
    if (page === "myachievements")
      content.innerHTML = `<h1>My Achievements</h1><ul><li>1st Prize in Coding Contest</li><li>Sports Championship Runner-up</li></ul>`;
    else if (page === "settings")
      content.innerHTML = `<h1>Settings</h1><p>Update your profile and preferences.</p>`;
    else if (page === "courses")
      content.innerHTML = `<h1>Courses</h1><p>View and manage your enrolled courses.</p>`;
    else if (page === "assignments")
      content.innerHTML = `<h1>Assignments</h1><p>View your assignments and deadlines.</p>`;
    else if (page === "grades")
      content.innerHTML = `<h1>Grades</h1><p>Check your academic performance.</p>`;
    else if (page === "schedule")
      content.innerHTML = `<h1>Schedule</h1><p>View your class timetable.</p>`;
    else if (page === "attendance")
      content.innerHTML = `<h1>Attendance</h1><p>Track your attendance records.</p>`;
    else if (page === "profile")
      content.innerHTML = `<h1>Profile</h1><p>View and update your profile information.</p>`;
    else
      content.innerHTML = `<h1>Student Dashboard</h1><p>Hello ${localStorage.getItem("username")}! Here’s your summary.</p>`;
  }
}