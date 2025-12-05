function createSootingStar() {
    const sky = document.querySelector('.night-sky');
    const star = document.createElement('span');
    star.classList.add('star');

    // পজিশন সেট করা
    let startY = Math.random() * window.innerHeight / 2; 
    let startX = window.innerWidth - (Math.random() * window.innerWidth / 4); // আরও একটু ডান দিকে চাপানো হয়েছে

    star.style.top = startY + 'px';
    star.style.left = startX + 'px';

    // সাইজ র‍্যান্ডম করা (CSS এর transform কে ওভাররাইট না করার জন্য সতর্ক থাকতে হবে)
    // আমরা সাইজ স্কেল করার বদলে width/height এবং box-shadow দিয়ে কন্ট্রোল করতে পারি,
    // অথবা আলাদা ভেরিয়েবল দিয়ে স্কেল করতে পারি। সহজ উপায়ে:
    
    let size = Math.random() * 1 + 0.5; // ছোট বড় করা
    star.style.width = (4 * size) + 'px';
    star.style.height = (4 * size) + 'px';

    // ডিউরেশন র‍্যান্ডম করা
    let duration = Math.random() * 2 + 1.5; 
    star.style.animationDuration = duration + 's';

    sky.appendChild(star);

    setTimeout(() => {
        star.remove();
    }, duration * 1000);
}

// তারা তৈরির গতি
setInterval(createSootingStar, 400); // প্রতি ৪০০ms এ একটি তারা (বেশি দিলে হিজিবিজি লাগবে)