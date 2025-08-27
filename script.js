document.getElementsByClassName("openbtn")[0].addEventListener("click", () => {
  document.getElementById("sidenav").style.width = "500px";
  document.getElementById("sidenav").style.visibility = "visible";
});

document.getElementsByClassName("closebtn")[0].addEventListener("click", () => {
  document.getElementById("sidenav").style.visibility = "hidden";
  document.getElementById("sidenav").style.width = "0";
});
