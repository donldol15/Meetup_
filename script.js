
const events = document.querySelectorAll('.events');
const filters = document.querySelector('.filters');


const typeSelect = document.querySelector('.custom-select[data-f="type"]');
if (typeSelect) {
  const options = typeSelect.querySelectorAll('.options div');
  const realSelectOptions = typeSelect.querySelectorAll('select option');

  options.forEach(opt => {
    if (opt.dataset.value === 'online') opt.dataset.value = 'offline';
    else if (opt.dataset.value === 'offline') opt.dataset.value = 'online';
  });

  realSelectOptions.forEach(opt => {
    if (opt.value === 'online') opt.value = 'offline';
    else if (opt.value === 'offline') opt.value = 'online';
  });
}


filters.addEventListener('change', e => {
    if (e.target.tagName !== 'SELECT') return;

    const activeFilters = {};

    document.querySelectorAll('.filters select').forEach(select => {
        const key = select.dataset.f;
        const value = select.value.trim().toLowerCase(); 
        if (value !== 'any') {
            activeFilters[key] = value;
        }
    });

    events.forEach(event => {
        let visible = true;

        for (let key in activeFilters) {
            const eventValue = (event.dataset[key] || "").trim().toLowerCase(); 

            if (key === 'distance') {
                const eventDistance = parseInt(eventValue);
                const filterDistance = parseInt(activeFilters[key]);
                if (isNaN(eventDistance) || eventDistance > filterDistance) {
                    visible = false;
                    break;
                }
            } else {
                if (eventValue !== activeFilters[key]) {
                    visible = false;
                    break;
                }
            }
        }

        event.classList.toggle('hide', !visible);
    });
});


document.querySelectorAll('.custom-select').forEach(custom => {
  const selected = custom.querySelector('.selected');
  const options = custom.querySelectorAll('.options div');
  const realSelect = custom.querySelector('select');

  selected.addEventListener('click', (e) => {
    e.stopPropagation();
    custom.classList.toggle('active');
  });

  options.forEach(option => {
    option.addEventListener('click', () => {
      const value = option.dataset.value;
      selected.textContent = option.textContent.trim();
      realSelect.value = value;
      realSelect.dispatchEvent(new Event('change', { bubbles: true }));
      custom.classList.remove('active');
    });
  });

  document.addEventListener('click', () => {
    custom.classList.remove('active');
  });
});



const indicator = document.querySelector('.scroll-indicator');

filters.addEventListener('scroll', () => {
  const maxScroll = filters.scrollWidth - filters.clientWidth;
  const percent = filters.scrollLeft / maxScroll;
  indicator.style.width = `${percent * 100}%`;
});