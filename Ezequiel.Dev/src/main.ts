import './style.css'
import bgskylogo from './assets/predios.jpeg'
import heroImg from './assets/me.png'
import spaconaves from './assets/spaconaves.png'
import heroprofile from './assets/heroprofile.png'
function showContent() {
  const content = document.querySelector<HTMLDivElement>('#hero-content');
  if (content) {
    if(content.style.display === 'none'){
      content.style.display = 'flex';
    }
    else{
      content.style.display = 'none';
    }
  }
  
}


document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
<section id="center">
  <div class="hero">
    <img src="${heroprofile}" class="hero-profile" alt="hero profile"/>
    <img src="${heroImg}" class="hero-image" alt="hero logo" width="100%" height="50%"/>
    <img src="${bgskylogo}" class="background-sky" alt="Background sky" width="100%" height="100%"/>
    <div class="background-spaceships">
      <img src="${spaconaves}" class="spaconaves" alt="Space ships" width="20%" height="100%"/>
    </div>
    <div class="box-button">
      <button id="show-content-btn">Click me</button>
    </div>
    <div class="hero-content" id="hero-content" style="display: none;">
      <h1>Hi I'm Ezequiel</h1>
      <p width="10px">I'm a passionate fullstack developer.</p>
      
    </div>
    
  </div>  
</section>


<section id="next-steps">
</section>

<div class="ticks"></div>
<section id="spacer"></section>
`
const buttonshowContent = document.querySelector<HTMLButtonElement>('#show-content-btn');
buttonshowContent?.addEventListener('click', showContent);
setupCounter(document.querySelector<HTMLButtonElement>('#counter')!)
