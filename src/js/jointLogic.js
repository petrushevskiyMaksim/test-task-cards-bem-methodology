const list = document.querySelector('.specialists__list');
const listItems = list.querySelectorAll('.specialists__card');
const searchInput = document.querySelector('.input');
const categoryButtons = document.querySelectorAll('.categories__button');
let selectedCategories = new Set(['all']);

// Инициализация
const allButton = document.querySelector('[data-text="all"]');
if (allButton) {
    allButton.classList.add('categories__button--active');
}

// Обработчик поиска
searchInput.addEventListener('input', (e) => {
    const searchText = e.target.value.toLowerCase().trim();

    // Если начали вводить текст - сбрасываем выбор категорий (кроме "All")
    if (searchText !== '') {
        selectedCategories.clear();
        selectedCategories.add('all');

        // Сбрасываем активность кнопок
        categoryButtons.forEach((btn) => {
            btn.classList.remove('categories__button--active');
        });

        // Активируем кнопку "All"
        if (allButton) allButton.classList.add('categories__button--active');
    }

    applyFilters(searchText);
});

// Обработчик кнопок категорий
categoryButtons.forEach((button) => {
    button.addEventListener('click', () => {
        const category = button.dataset.text;

        // При выборе категории - очищаем поле поиска
        searchInput.value = '';

        // Обработка кнопки "All"
        if (category === 'all') {
            selectedCategories.clear();
            selectedCategories.add('all');
            categoryButtons.forEach((btn) => {
                btn.classList.remove('categories__button--active');
            });
            button.classList.add('categories__button--active');
        } else {
            selectedCategories.delete('all');
            if (allButton)
                allButton.classList.remove('categories__button--active');

            if (selectedCategories.has(category)) {
                selectedCategories.delete(category);
                button.classList.remove('categories__button--active');
            } else {
                selectedCategories.add(category);
                button.classList.add('categories__button--active');
            }

            if (selectedCategories.size === 0) {
                selectedCategories.add('all');
                if (allButton)
                    allButton.classList.add('categories__button--active');
            }
        }

        applyFilters('');
    });
});

// Основная функция фильтрации
function applyFilters(searchText) {
    let foundAny = false;
    const categories = Array.from(selectedCategories);

    listItems.forEach((item) => {
        const title = item.querySelector('.title-card__link');
        const cardCategory =
            item
                .querySelector('.lable-card')
                ?.textContent.trim()
                .toLowerCase() || '';

        // Проверяем оба условия
        const titleMatch =
            searchText === '' ||
            (title && title.textContent.toLowerCase().includes(searchText));

        const categoryMatch =
            categories.includes('all') ||
            categories.some((cat) => cardCategory.includes(cat.toLowerCase()));

        const isMatch = titleMatch && categoryMatch;

        item.style.display = isMatch ? '' : 'none';

        if (isMatch) foundAny = true;
    });

    // Управление сообщением
    const existingMessage = list.nextElementSibling?.classList?.contains(
        'no-results-message'
    )
        ? list.nextElementSibling
        : null;

    if (!foundAny && (searchText !== '' || !categories.includes('all'))) {
        const messageText =
            searchText !== ''
                ? `По запросу "${searchText}" ничего не найдено`
                : `В выбранных категориях ничего не найдено`;

        if (!existingMessage) {
            const message = document.createElement('div');
            message.classList.add('no-results-message');
            message.textContent = messageText;
            message.style.cssText =
                'color: #666; padding: 20px; text-align: center;';
            list.insertAdjacentElement('afterend', message);
        } else {
            existingMessage.textContent = messageText;
        }
    } else {
        if (existingMessage) {
            existingMessage.remove();
        }
    }
}
