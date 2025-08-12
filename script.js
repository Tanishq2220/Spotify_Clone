let songIndex = 0;
let audioElement = new Audio('sounds/TheNightWeMet.mp3');
let masterPlay = document.getElementById('masterPlay');
let myProgressBar = document.getElementById('myProgressBar');
let masterSongName = document.getElementById("masterSongName");
let gif = document.getElementById('gif');
let songItems = Array.from(document.getElementsByClassName('songItem'));
//audioElement.play();

let songs = [
    {songName: "The Night We Met", filePath: "sounds/0.mp3", coverPath: "covers/LH.jpg" , name: "The Night We Met"},
    {songName: "Meet Me in the Woods", filePath: "sounds/1.mp3", coverPath: "covers/LH.jpg", name: "Meet Me in the Woods"},
    {songName: "Love Like Ghosts", filePath: "sounds/2.mp3", coverPath: "covers/LH.jpg", name: "Love Like Ghosts"},
    {songName: "Until The Night Turns", filePath: "sounds/3.mp3", coverPath: "covers/LH.jpg", name: "Until The Night Turns"},
    {songName: "Fool For Love", filePath: "sounds/4.mp3", coverPath: "covers/LH.jpg", name: "Fool For Love"},
    {songName: "Cursed", filePath: "sounds/5.mp3", coverPath: "covers/LH.jpg", name: "Cursed"}
]

songItems.forEach((element , i)=>{
    element.getElementsByTagName("img")[0].src = songs[i].coverPath;
    element.getElementsByClassName("songName")[0].innerText = songs[i].name;
})

masterPlay.addEventListener('click' , ()=>{
    if(audioElement.paused || audioElement.currentTime <=0){
        audioElement.play();
        masterPlay.classList.remove('fa-circle-play');
        masterPlay.classList.add('fa-circle-pause');
        gif.style.opacity = 1;
    }else{
        audioElement.pause();
        masterPlay.classList.remove('fa-circle-pause');
        masterPlay.classList.add('fa-circle-play');
        gif.style.opacity = 0; 
    }
})

audioElement.addEventListener('timeupdate' , ()=>{
    console.log("TimeUpdate");

    progress = parseInt((audioElement.currentTime / audioElement.duration) * 100);
    myProgressBar.value = progress;
})

myProgressBar.addEventListener('change' , ()=>{
    audioElement.currentTime = myProgressBar.value * audioElement.duration/100;
})


const makeAllPlays = () => {
    Array.from(document.getElementsByClassName('songItemPlay')).forEach((element) => {
        element.classList.remove('fa-circle-pause');
        element.classList.add('fa-circle-play');
    });
};

Array.from(document.getElementsByClassName('songItemPlay')).forEach((element) => {
    element.addEventListener('click', (e) => {
        makeAllPlays();
        songIndex = parseInt(e.currentTarget.id); // Get index from ID
        e.currentTarget.classList.remove('fa-circle-play');
        e.currentTarget.classList.add('fa-circle-pause');

        audioElement.src = songs[songIndex].filePath; // Load selected song
        audioElement.currentTime = 0;
        audioElement.play();

        masterPlay.classList.remove('fa-circle-play');
        masterPlay.classList.add('fa-circle-pause');
        gif.style.opacity = 1;
    });
});


document.getElementById('next').addEventListener('click',()=>{
    if(songIndex > 5){
        songIndex = 0;
    }else{
        songIndex += 1;
    }

    audioElement.src = songs[songIndex].filePath; // Load selected song
    audioElement.currentTime = 0;
    masterSongName.innerText = songs[songIndex].name;
    audioElement.play();

    masterPlay.classList.remove('fa-circle-play');
    masterPlay.classList.add('fa-circle-pause');
    gif.style.opacity = 1;
})


document.getElementById('previous').addEventListener('click',()=>{
    if(songIndex < 0){
        songIndex = 5;
    }else{
        songIndex -= 1;
    }

    audioElement.src = songs[songIndex].filePath; // Load selected song
    audioElement.currentTime = 0;
    masterSongName.innerText = songs[songIndex].name;
    audioElement.play();

    masterPlay.classList.remove('fa-circle-play');
    masterPlay.classList.add('fa-circle-pause');
    gif.style.opacity = 1;
})