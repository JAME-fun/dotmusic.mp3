const userAudio = document.getElementById("audioFile");
const audioPlayer = document.getElementById("audioPlayer");

userAudio.addEventListener('change', function(event) {
    const audio = event.target.files[0];

    if (audio) {
        const audioURL = URL.createObjectURL(audio);

        audioPlayer.src = audioURL;
        audioPlayer.load();
    }
});
