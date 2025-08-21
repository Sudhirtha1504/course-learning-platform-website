// Load selected course from localStorage
const courseDetailContainer = document.getElementById("course-detail");
const course = JSON.parse(localStorage.getItem("selectedCourse"));

// Track completed lessons
let completedLessons = JSON.parse(localStorage.getItem(`progress_${course?.id}`)) || [];

function updateProgress() {
  const progressPercent = Math.round((completedLessons.length / course.lessons.length) * 100);
  document.getElementById("progress-bar").style.width = progressPercent + "%";
  document.getElementById("progress-text").innerText = progressPercent + "% completed";

  // Save progress
  localStorage.setItem(`progress_${course.id}`, JSON.stringify(completedLessons));
}

function renderCourse(course) {
  courseDetailContainer.innerHTML = `
    <h2>${course.title}</h2>
    <p><strong>Instructor:</strong> ${course.instructor}</p>
    <p><strong>Category:</strong> ${course.category}</p>
    <p><strong>Rating:</strong> ⭐ ${course.rating}</p>

    <!-- Video Player Area -->
    <div id="video-container">
      <video id="course-video" width="600" controls>
        <source src="${course.lessons[0].video}" type="video/mp4">
      </video>
    </div>

    <!-- Progress Bar -->
    <div class="progress-container">
      <div id="progress-bar"></div>
    </div>
    <p id="progress-text">0% completed</p>

    <h3>Lessons:</h3>
    <ul id="lesson-list">
      ${course.lessons.map((lesson, index) => `
        <li data-index="${index}" class="lesson-item">
          ${lesson.title} - ${lesson.duration}
          ${completedLessons.includes(index) ? "✅" : ""}
        </li>`).join("")}
    </ul>
  `;

  // Setup initial video event
  setupVideoEvents(0);

  // Lesson clicks
  document.querySelectorAll(".lesson-item").forEach(item => {
    item.addEventListener("click", () => {
      const lessonIndex = parseInt(item.getAttribute("data-index"));
      loadLesson(lessonIndex);
    });
  });

  updateProgress();
}

function loadLesson(index) {
  const lesson = course.lessons[index];
  const videoContainer = document.getElementById("video-container");

  // Replace video player with new source
  videoContainer.innerHTML = `
    <video id="course-video" width="600" controls>
      <source src="${lesson.video}" type="video/mp4">
    </video>
  `;

  setupVideoEvents(index);
}

function setupVideoEvents(index) {
  const video = document.getElementById("course-video");
  video.addEventListener("ended", () => {
    if (!completedLessons.includes(index)) {
      completedLessons.push(index);
      markLessonCompleted(index);
    }
  });
}

function markLessonCompleted(index) {
  const item = document.querySelector(`.lesson-item[data-index="${index}"]`);
  if (item && !item.innerHTML.includes("✅")) {
    item.innerHTML += " ✅";
  }
  updateProgress();
}

// Init
if (course) {
  renderCourse(course);
} else {
  courseDetailContainer.innerHTML = "<p>No course selected.</p>";
}
