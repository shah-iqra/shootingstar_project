function createSootingStar() {
    const sky = document.querySelector('.night-sky');
    const star = document.createElement('span');
    star.classList.add('star');

    // তারাটি স্ক্রিনের কোথায় শুরু হবে তা র‍্যান্ডমভাবে নির্ধারণ করা
    // আমরা চাই তারাগুলো মূলত ওপরের ডান দিক থেকে আসুক
    let startY = Math.random() * window.innerHeight / 2; // ওপরের অর্ধেকের মধ্যে
    let startX = window.innerWidth - (Math.random() * window.innerWidth / 3); // ডানদিকের এক-তৃতীয়াংশের মধ্যে

    star.style.top = startY + 'px';
    star.style.left = startX + 'px';

    // তারার আকার একটু ছোট-বড় করা (বৈচিত্র্যের জন্য)
    let size = Math.random() * 1.5 + 0.5; // 0.5 থেকে 2 এর মধ্যে স্কেল
    star.style.transform += ` scale(${size})`;

    // তারার গতিবেগ র‍্যান্ডম করা (Duration)
    let duration = Math.random() * 2 + 1; // ১ থেকে ৩ সেকেন্ডের মধ্যে
    star.style.animationDuration = duration + 's';

    // তারাটি আকাশে যোগ করা
    sky.appendChild(star);

    // অ্যানিমেশন শেষ হওয়ার পর তারাটি HTML থেকে মুছে ফেলা (নাহলে ব্রাউজার স্লো হয়ে যাবে)
    setTimeout(() => {
        star.remove();
    }, duration * 1000); // duration সেকেন্ড পর মুছবে
}

// প্রতি ২০০ মিলিসেকেন্ড পর পর একটি নতুন তারা তৈরি হবে
setInterval(createSootingStar, 200);