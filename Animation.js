/*
-------ANIMATION (لتبين واخفاء الصور )
// عند الضغط (Click) على العنصر الذي يحمل ID باسم testBtn
$("#testBtn").click(function () {

    // قم بإخفاء (Hide) العنصر الذي يحمل ID باسم imgTest
    // الرقم 300 يمثل مدة الحركة (Animation) بالملي ثانية (أي 0.3 ثانية)
    $("#imgTest").hide(300);

});
*/


/*

--------------CUTOM ANIMATION(عرض صوره وعمل عليها تغيرات لما اكبس ع الزر )
// 1. عند الضغط على الزر الذي يحمل ID باسم testBtn
$("#testBtn").click(function () {

    // 2. ابدأ عملية تحريك (animate) للعنصر الذي يحمل ID باسم imgTest
    $("#imgTest").animate({
        // الأهداف: تغيير العرض والطول إلى 500 بكسل
        width: 500,
        height: 500,
    }, {
        // 3. الإعدادات الإضافية للأنيميشن:
        duration: 10000, // مدة الحركة 10 ثوانٍ (10000 ملي ثانية)
        easing: "swing", // نمط الحركة (تبدأ ببطء ثم تسرع ثم تنتهي ببطء)

        // 4. دالة تنفذ عند اكتمال الحركة تماماً (Complete)
        complete: function () {
            alert("Done!"); // إظهار رسالة تنبيه مكتوب فيها "Done!"
        },

        // 5. دالة تنفذ مع كل خطوة (Step) أثناء الحركة
        step: function (v, ev) {
            // v: القيمة الحالية للخاصية التي تتحرك الآن
            // ev: تحتوي على معلومات عن الخاصية (مثل اسمها)

            // إذا كانت الخاصية التي تتحرك حالياً هي العرض (width)
            if (ev.prop == "width") {
                // قم بطباعة قيمتها الحالية في الـ Console
                console.log(v);
            }
        }
    });
// دالة stop تستخدم لإيقاف الحركة (Animation) الجارية حالياً
// $("#imgTest").stop(clearQueue, jumpToEnd);
    $("#imgTest").stop(false, true);
});

*/


$(".popup").click(function (ev) {
    var src = $(this).prop("src"); // جلب مسار الصورة المفصّلة
    $("#currentImage").prop("src", src); // تعيين المسار للصورة الكبيرة داخل المودال
    $("#imgModal").fadeIn(500); // إظهار المودال بتأثير التلاشي
});

$("#closeImgModal").click(function () {
    $("#imgModal").fadeOut(500); // إغلاق المودال
});