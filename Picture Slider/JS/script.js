const images = [
  "Images/img1.jfif",
  "Images/img2.jfif",
  "Images/img3.jfif",
  "Images/img4.jfif",
  "Images/img5.jfif"
];

let currImage = 0;
const slide = document.getElementById("slide");

function nextImage() {
  if (currImage >= 4) {
    currImage = 0;   
  } else {
    currImage++;
  }
  slide.src = images[currImage];
}
  
function prevImage() {
  if (currImage <= 0) {
    currImage = 4;
  } else {
    currImage--;
  }
  slide.src = images[currImage];
}