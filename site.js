(() => {
const root=document.querySelector('.v-page');if(window.Vibe) Vibe.mount(root);
const message=document.querySelector('#message'),status=document.querySelector('#copy-status');
document.querySelectorAll('.issue').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('.issue').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));message.textContent='Здравствуйте, Владимир! '+button.dataset.issue+' Модель: … Подскажите, можно ли обратиться к вам с этой проблемой?';status.textContent='';}));
document.querySelector('#copy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(message.textContent);status.textContent='Текст скопирован. Добавьте модель и отправьте мастеру в VK.';}catch{const sel=getSelection(),range=document.createRange();range.selectNodeContents(message);sel.removeAllRanges();sel.addRange(range);status.textContent='Текст выделен. Скопируйте его сочетанием клавиш или через меню.';}});
})();
