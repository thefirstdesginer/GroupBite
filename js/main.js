// اختر كل الأزرار في الكروت
const joinButtons = document.querySelectorAll(".restaurant-card button");

// نعمل مصفوفة لتتبع عدد الأشخاص لكل كارت
let participants = [4, 6, 3]; // مثال: عدد الأشخاص الحالي لكل مطعم

joinButtons.forEach((button, index) => {
  button.addEventListener("click", () => {
    // زيادة عدد الأشخاص
    participants[index] += 1;

    // تحديث النص في الكارت
    const card = button.parentElement;
    let p = card.querySelector("p");
    p.textContent = `People Joined: ${participants[index]} / 10`;

    // رسالة تأكيد
    alert("تم الانضمام للطلب!");

    // تعطيل الزر بعد الانضمام
    button.disabled = true;
    button.textContent = "تم الانضمام";
  });
});

// Hero Button scroll
const heroBtn = document.getElementById("hero-btn");
heroBtn.addEventListener("click", () => {
  // ننقل لسكشن المطاعم
  const restaurantSection = document.querySelector(".restaurants");
  restaurantSection.scrollIntoView({ behavior: "smooth" });
});

// Hamburger Menu toggle
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("nav-links");

hamburger.addEventListener("click", () => {
  // نستخدم getComputedStyle بدل style مباشرة
  if (window.getComputedStyle(navLinks).display === "none") {
    navLinks.style.display = "flex";
  } else {
    navLinks.style.display = "none";
  }
});
