let butt=document.querySelector("button");
let input=document.querySelector("input");
let bod=document.querySelector("#dis");

butt.addEventListener("click",()=>{
  let res=input.value;
 let pos=fetch(`http://api.weatherapi.com/v1/current.json?key=b83679fe736a435b8a7165011263012&q=${res}&aqi=no`);
 pos.then((data)=>{
    let ans=data.json();
    ans.then((val)=>{
        let temp=val.current.temp_c ;
       
        // console.log(val);
    // document.querySelector.append();
   bod.textContent=`todays temp is ${temp}`;
   
    })
 })
})