/* Theme lives beside, independently of, the user's learning backup. */
const themeKey='kataTheme';
let kataTheme='dark';
try {
  const savedTheme=localStorage.getItem(themeKey);
  if(savedTheme==='light'||savedTheme==='dark')kataTheme=savedTheme;
} catch {}
function paintTheme(){
  document.documentElement.dataset.theme=kataTheme;
  const meta=document.querySelector('meta[name="theme-color"]');
  if(meta)meta.setAttribute('content',kataTheme==='dark'?'#101b1b':'#f7f9f8');
}
paintTheme();
function themeButton(){
  const dark=kataTheme==='dark',label=dark?'Switch to light theme':'Switch to dark theme';
  return '<button class="themeToggle" aria-label="'+label+'" title="'+label+'" aria-pressed="'+dark+'" onclick="switchTheme(this)"><i data-lucide="'+(dark?'sun':'moon')+'"></i></button>';
}
function switchTheme(button){
  kataTheme=kataTheme==='dark'?'light':'dark';
  try{localStorage.setItem(themeKey,kataTheme)}catch{}
  paintTheme();
  if(button){
    const dark=kataTheme==='dark',label=dark?'Switch to light theme':'Switch to dark theme';
    button.setAttribute('aria-label',label);
    button.setAttribute('title',label);
    button.setAttribute('aria-pressed',String(dark));
    button.innerHTML='<i data-lucide="'+(dark?'sun':'moon')+'"></i>';
    icons();
  }
}
