//console.dir(document)
//var abebe = document.getElementById("two")
//console.log(abebe)
///console.log(abebe.className)
///abebe.className ="red"
//var elone  =document.querySelector("li")
//console.log(elone)
//var el =document.getElementsByClassName("red")
//console.log(el)

//var el = document.querySelectorAll(".yellow")
//console.log(el)
//el[0].className = "pink"




//return multiple element
//let tagElements = document.getElementsByTagName("h1")
//console.log(tagElements)
// select one element
//console.log(tagElements[0])


//
//var el = document.getElementsByClassName("yellow")
//console.log(el)

//using getElementsById()
//var el3 = document.getElementsByTagName("li")
//console.log(el3)
//for(var i =0; i<el3.length; i = i+1){
  //  var selectedItem = el3[i]
  //  selectedItem.className = "yellow"
//}

// using getElementsByClassName


//let liElementsClassRed = document.getElementsByClassName("red")
//console.log(liElementsClassRed)
 //for(let i = 0; i< liElementsClassRed.length; i++){
    //const element = liElementsClassRed[i]
   // element.className = "blue"
 //}



 ///1 Given an array of numbers, write a function that prints in the console another array
//which contains all the even numbers in the original array, which also have even indexes only.
//○ Test 1: getOnlyEvens([1, 2, 3, 6, 4, 8]) prints [ 4]
//○ Test 2: getOnlyEvens([0, 1, 2, 3, 4]) prints [0, 2, 4]
//function getOnlyEvens(arr){
  //  let result = [];
    //for (let i =0; i< arr.length; i+=2){
      //  if(arr[i] %2 ===0){
        ///    result.push(arr[i]);
        //}
   // }
    //console.log(result)
//}



//function reverseCompare(num){
  //  let tens = Math.floor(num/10);
    //let ones = num%10;
    //let reversed = ones * 10 +tens;
    //if(num > reversed){
      //  console.log("ok")
   // }
    //else{
      //  console.log("not ok");
    //}
///}


//
//function returnFactorial(num){
  ///  let result = 1;
    ///for(let i =1; i<=num; i++){
       /// result *=i;
    //}
    //return result;
///}
//console.log(returnFactorial(5))

//var el = document.querySelector(".yellow")
//console.log(el)
//var family = el.parentNode;
//console.log(family)

//console.log(document.getElementById("listoffruits").firstElementChild);
//console.log(document.getElementById("listoffruits").lastElementChild)
///console.log(document.getElementById("two").parentElement)
//console.log(document.getElementById("three").nextElementSibling)
//console.log(document.querySelectorAll('.yellow:nth-child(2)'));
///var el = document.getElementById("two");
///console.log(el)
///el.className = "pink";
//el.textContent = "Ice cream"

//var someParagraph = document.createElement("p")
//console.log(someParagraph)
//someParagraph.textContent = "win to win"
//document.body.appendChild(someParagraph)


//let liElem = document.createElement("li")
//console.log(liElem)
//let parent = document.getElementById("numbersList");
//liElem.innerText = "hi everyone"
///parent.prepend(liElem)
//liElem.innerHTML = "<i>selam new using innerHtml<i/>"


//let childelement = document.getElementById("two")
//parent.removeChild(childelement)
///console.log(childelement)



//////////////////let parent = document.getElementById("listoffruits")
//var el = document.querySelector("#two")
//console.log(el)
//el.classList.add("win")
//console.log(parent.classList)
//parent.id = "newID"
///console.log(parent.id)
///console.log(parent.hasAttribute("href"))
//console.log(parent.hasAttribute("id"))
///console.log(parent.getAttribute("type"))
//parent.setAttribute("class", "yellow")
///parent.setAttribute("name","abebe")

//let imageElement = document.createElement("img")
//console.log(imageElement)
//imageElement.setAttribute(
  //"src",
  ///"https://images.unsplash.com/photo-1648737966636-2fc3a5fffc8a?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDF8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"

//)
//parent.appendChild(imageElement)
//imageElement.setAttribute("width", "100%")

//inline styling
//var el = document.querySelector("h1")
//el.style.backgroundColor = "blue"
//el.style.color = "white"
//el.style.padding = "10px"
//el.style.borderBottom = "2px solid black"
//el.style.borderColor = "red"
///el.style.fontSize = "30px"
//el.style.fontFamily ="italic"



//console.log(el)

//let wema = document.getElementById("two")
//function changeColor(){
//wema.style.color = "blue"
//wema.style.backgroundColor = "yellow"
 //}




