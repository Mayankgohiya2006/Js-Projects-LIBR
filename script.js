const colorbox = document.querySelector(".color-box");
const Refresh = document.querySelector("#Refresh");
const ColourOne = document.querySelector("#ColourOne");


Refresh.addEventListener('click',()=>{
    const hexcodelogic = [0,1,2,3,4,5,6,7,8,9,"a","b","c","d","e","f"]

   let hexcodestring = '#';

    let i=0;
    while(i<6){
        const number = Math.floor(Math.random()* hexcodelogic.length);
        hexcodestring = hexcodestring + hexcodelogic[number];
        i++;
    }

    let colourchnage = hexcodestring.innerHTML; 

    colorbox.style.backgroundColor = hexcodestring;
  
    ColourOne.innerHTML = hexcodestring;

});

 

