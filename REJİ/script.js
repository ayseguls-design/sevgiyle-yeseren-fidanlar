if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js')
            .then(reg => console.log('Çevrimdışı mod aktif.'))
            .catch(err => console.log('Hata:', err));
    });
}

const player = document.getElementById('audio-player');
const title = document.getElementById('now-playing');

function playMusic(file, name) {
    player.src = "audio/" + file;
    title.innerText = "Şu an çalıyor: " + name;
    player.play();
}