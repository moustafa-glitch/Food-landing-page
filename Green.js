// تحديد قسم العروض
const offers = document.querySelector("#offers");

// تحديد الكروت الثلاثة
const cards = document.querySelectorAll(
    "#offers .offers-ittem > .img"
);

// عند الوقوف بالماوس على أي كارت
cards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        // إزالة التكبير من الكروت الأخرى
        cards.forEach(item => {
            item.classList.remove("expanded");
        });

        // تكبير الكارت الحالي
        card.classList.add("expanded");

    });

});

// عند خروج الماوس من قسم العروض
offers.addEventListener("mouseleave", () => {

    // إرجاع جميع الكروت لحجمها الطبيعي
    cards.forEach(card => {
        card.classList.remove("expanded");
    });

});