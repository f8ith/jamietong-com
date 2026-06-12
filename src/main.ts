import './style.css'



document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
<section id="center">
  <button class="fixed bottom-4 right-4 px-2 py-1 bg-white text-black">
    Contact Me
  </button>
  <div class="flex-col p-10 mt-16 ml-32 mr-48">
    <h1 class="text-6xl font-bold w-max">
      Jamie Tong
    </h1>
    <div class="flex flex-row">
      <i class="si">
      </i>
      <i class="Mail">
      </i>
    </div>
    <h3 class="mt-8 text-2xl font-semibold w-max">
      Projects
    </h3>
    <div>
      <div>
        shadps4
      </div>
      <div>
      gbm_fork
      </div>
      <div>
        iol
      </div>
        kanata-vigem
      <div>
        nise - Nise Is (A) Shitty Emulator
      </div>
    </div>
  </div>
</section>
  <div id="social">
    <svg class="icon" role="presentation" aria-hidden="true"><use href="/icons.svg#social-icon"></use></svg>
    <h2>Connect with us</h2>
    <p>Join the Vite community</p>
    <ul>
      <li><a href="https://github.com/vitejs/vite" target="_blank"><svg class="button-icon" role="presentation" aria-hidden="true"><use href="/icons.svg#github-icon"></use></svg>GitHub</a></li>
      <li><a href="https://chat.vite.dev/" target="_blank"><svg class="button-icon" role="presentation" aria-hidden="true"><use href="/icons.svg#discord-icon"></use></svg>Discord</a></li>
      <li><a href="https://x.com/vite_js" target="_blank"><svg class="button-icon" role="presentation" aria-hidden="true"><use href="/icons.svg#x-icon"></use></svg>X.com</a></li>
    </ul>
  </div>
</section>

<div class="ticks"></div>
<section id="spacer"></section>
`

setupCounter(document.querySelector<HTMLButtonElement>('#counter')!)
