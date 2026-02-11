let input1 = document.querySelector(".questionOne");
let input2 = document.querySelector(".questionTwo");
let button = document.querySelector("button");
let result = document.querySelector("h1");
let para = document.querySelector(".explain");
let question1 = document.querySelector(".question");
let question2 = document.querySelector(".secondQuestion");
let img = document.querySelector("img");
button.onclick = function () {
  console.log("button check");
  let answer1 = input1.value;
  console.log(answer1);
  let answer2 = input2.value;
  console.log(answer2);
  if (answer1 === "Red" && answer2 === "Shy") {
    console.log("Kent Mansley");
    button.style.display = "none";
    input1.style.display = "none";
    input2.style.display = "none";
    question1.style.display = "none";
    question2.style.display = "none";
    img.src =
      "ironGiantKent.jpeg";
    result.innerHTML = "You are Kent Mansley!";
    para.innerHTML =
      "Kent Mansley is personality type ESTJ according to the MBTI test and is a paranoid and ruthless agent with a hunger to further his own career. Scripted as a lowly agent in Washington, Kent has spent most of his life as an unnoticed federal government agent working in a cubicle.";
  } else if (answer1 === "Red" && answer2 === "Adventurous") {
    console.log("Hogarth Hughes");
    button.style.display = "none";
    input1.style.display = "none";
    input2.style.display = "none";
    question1.style.display = "none";
    question2.style.display = "none";
    img.src =
      "ironGiantHogarth.jpeg";
    result.innerHTML = "You are Hogarth Hughes!";
    para.innerHTML =
      "Hogarth Hughes is personality type ENFP according to the MBTI test and is a highly imaginative, energetic, and curious 9-year-old. He is driven by a desire for adventure, a deep sense of empathy for the Giant, and a rebellious, independent streak that defies authority to do what he believes is right.";
  } else if (answer1 === "Blue" && answer2 === "Adventurous") {
    console.log("The Iron Giant");
    button.style.display = "none";
    input1.style.display = "none";
    input2.style.display = "none";
    question1.style.display = "none";
    question2.style.display = "none";
    img.src =
      "ironGiant.jpg";
    result.innerHTML = "You are The Iron Giant!";
    para.innerHTML =
      "The Iron Giant is personality type ISFJ according to the MBTI test and is quiet, intensely loyal, and driven by a strong desire to protect those he cares about, specifically Hogarth, while often putting others' needs above his own safety.";
  } else if (answer1 === "Blue" && answer2 === "Shy") {
    console.log("Dean");
    button.style.display = "none";
    input1.style.display = "none";
    input2.style.display = "none";
    question1.style.display = "none";
    question2.style.display = "none";
    img.src =
      "ironGiantDean.png";
    result.innerHTML = "You are Dean McCoppin!";
    para.innerHTML =
      "Dean McCoppin is personality type INFP according to the MBTI test and is relaxed, rebellious against conventional society, and comfortable being an outsider as well as a father figure for Hogarth Hughes.";
  }
};