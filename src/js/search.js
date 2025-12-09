const list = document.querySelector('.specialists__list');
const listItems = list.querySelectorAll('.specialists__card');
const searchInput = document.querySelector('.input');

searchInput.addEventListener('input', (e) => {
    const searchText = e.target.value.toLowerCase().trim();
    let foundAny = false;

    if (!listItems) return;

    listItems.forEach((item) => {
        const title = item.querySelector('.title-card__link');

        if (!title) return;

        const titleText = title.textContent.toLowerCase();
        console.log(titleText.includes(searchText));

        const isMatch = titleText.includes(searchText);

        item.style.display = isMatch ? '' : 'none';

        if (isMatch) foundAny = true;
    });

    const existingMessage = list.nextElementSibling?.classList?.contains(
        'no-results-message'
    )
        ? list.nextElementSibling
        : null;

    if (!foundAny && searchText !== '') {
        if (!existingMessage) {
            const message = document.createElement('div');
            message.classList.add('no-results-message');
            message.textContent = `По запросу "${e.target.value}" ничего не найдено`;
            message.style.color = '#666';
            message.style.padding = '20px';
            message.style.textAlign = 'center';

            list.insertAdjacentElement('afterend', message);
        } else {
            existingMessage.textContent = `По запросу "${e.target.value}" ничего не найдено`;
        }
    } else {
        if (existingMessage) {
            existingMessage.remove();
        }
    }

    if (searchText === '') {
        listItems.forEach((item) => {
            item.style.display = '';
        });

        const messageToRemove = list.nextElementSibling?.classList?.contains(
            'no-results-message'
        )
            ? list.nextElementSibling
            : null;
        if (messageToRemove) {
            messageToRemove.remove();
        }
    }
});
