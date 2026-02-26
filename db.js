
document.getElementById("yesBtn").addEventListener("click", function() {
    // Show celebration page
    document.querySelector(".firstpage").style.display = "none";
    document.getElementById("celebration").style.display = "flex";



    // Play music
    const music = document.getElementById("bgMusic");
    music.volume = 0.4;  // optional, 40% volume
    music.play();
});

document.getElementById('noBtn').addEventListener("click", function() {
    alert("😅 Option ledhu Nanna! You have to choose only YES! 😁")
})

// document.addEventListener("DOMContentLoaded", function() {
//     const now = new Date();
//     const releaseDate = new Date(now.getFullYear(), 2, 5, 0, 0, 0); // March 5, 12:00 AM

//     if(now < releaseDate) {
//         // Before March 5 → show countdown or “Patience” message
//         document.body.innerHTML = `
//             <div style="display:flex;justify-content:center;align-items:center;height:100vh;text-align:center;padding:20px;">
//                 <h1>🎂 Patience, Nanna! Your surprise will unlock on March 5 at 12:00 AM! 🎁</h1>
//             </div>
//         `;
//     } else {
//         // After March 5 → show celebration content
//         document.querySelector(".firstpage").style.display = "none";
//         const celebration = document.getElementById("celebration");
//         if(celebration) celebration.style.display = "flex";

//         // Play background music
//         const music = document.getElementById("bgMusic");
//         if(music) {
//             music.volume = 0.4;
//             music.play();
//         }

//         // Optional: Start balloon animation, glowing text already handled by CSS
//     }

//     // Optional countdown (updates every second)
//     const countdownElement = document.getElementById("countdown");
//     if(countdownElement) {
//         function updateCountdown() {
//             const now = new Date();
//             const diff = releaseDate - now;
//             if(diff <= 0) {
//                 location.reload(); // Refresh to show celebration
//             } else {
//                 const hours = Math.floor(diff/1000/60/60);
//                 const minutes = Math.floor((diff/1000/60)%60);
//                 const seconds = Math.floor((diff/1000)%60);
//                 countdownElement.innerText = `⏳ Unlocks in ${hours}h ${minutes}m ${seconds}s`;
//             }
//         }
//         setInterval(updateCountdown, 1000);
//         updateCountdown();
//     }
// });