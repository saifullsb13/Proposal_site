const steps = [
  {
    title: "Hey you, yes you! 🔥",
    text: "Try looking at the top left corner 👀"
  },
  {
    title: "Why do I prefer you more? ❤️",
    text: `Because... I love you more than I said 💕

Karon tumi amar moner shobcheye special jayga ta niye niyecho.
Ami jokhon tomay bhabi, amar shob chinta hariye jay.
Tumi amar din er shobcheye shundor part.
Tomar ekta message amar mood completely change kore dite pare.
Ami tomake just like kori na, ami tomay deeply feel kori.
Tumi amar shanti, amar happiness, amar comfort.
Ami chai tomar shathe amar shob kichu share korte.
Tumi amar jiboner ekta ongsho hoye gecho, jeta ami harate chai na.
Ami jani na future ki, but ami chai tumi thako amar shathe.
Tomar chokher moddhe ami amar shob shopno dekhi.
Ami tomake bhalobashi, joto ta bole bujhana jay tar cheyeo beshi.
Tumi ki amar hoye thakbe? ❤️`
  },
  {
    title: "Truth 💖",
    text: `I love you more when you know, day didn't go well...

Jokhon amar din ta baje jay, tokhon sudhu tomakei mone pore.
Tomar kotha mone porlei mone hoy shob thik hoye jabe.
Tumi amar safe place, amar shobcheye boro shanti.
Ami chai amar shob koshto tomar kach e bolte.
Tomar ekta “ki holo?” amar mon ke halka kore dey.
Ami jani tumi thakle ami konodin eka na.
Tumi amar moner shobcheye gorom jayga.
Ami chai tomar shathe amar shob dukkho-vul share korte.
Tomar shathe thakle jibon ta onek easy mone hoy.
Ami tomake shudhu valo shomoy e na, kharap shomoy eo chai.
Tumi amar strength jokhon ami weak hoye jai.
Tumi ki amar shob din er shathi hobe? 💖`
  },
  {
    title: "Forever ♾️",
    text: `I love you more at your lowest ❤️

Tumi jokhon nijeke weak mone koro, tokhon ami tomar pashe thakte chai.
Tumi jokhon chupi chupi kosto pao, ami sheta bujhte chai.
Ami chai tumi amar upor bhorsha korte paro.
Tumi jemon acho, ami tomake temni bhalobashi.
Tomar flaws gulo amar kacheo shundor.
Ami tomake konodin change korte chai na.
Ami chai tomar shob kharap shomoy e tomar haath dhorte.
Tumi jodi pore jao, ami tomake tulbo.
Ami tomake konodin eka feel korte dibo na.
Tumi amar priority, amar shobcheye boro care.
Ami chai tomar shathe ekta long, shundor future.
Tumi ki amar shathe thakbe forever? ♾️❤️`
  }
];

let current = 0;

function nextStep() {
  current++;
  if (current >= steps.length) current = 0;

  document.getElementById("title").innerText = steps[current].title;
  document.getElementById("text").innerText = steps[current].text;
}

/* generate bubbles */
const bubbleContainer = document.querySelector(".bubbles");

for (let i = 0; i < 25; i++) {
  let span = document.createElement("span");
  span.style.left = Math.random() * 100 + "%";
  span.style.animationDuration = (5 + Math.random() * 10) + "s";
  span.style.width = span.style.height = (10 + Math.random() * 20) + "px";
  bubbleContainer.appendChild(span);
}