function showPoem(){
  const poem=document.getElementById(decodeURIComponent(location.hash.slice(1)));
  if(poem?.matches('details')){
    poem.open=true;
    poem.scrollIntoView();
  }
}
window.addEventListener('hashchange',showPoem);
showPoem();
