const categoryButtons = document.querySelectorAll('.categories__button');
const cardsList = document.querySelectorAll('.specialists__card');
const selectedCategories = new Set(); // Храним выбранные категории

// Инициализируем "All" как выбранную категорию по умолчанию
const allButton = document.querySelector('[data-text="all"]');
if (allButton) {
    selectedCategories.add('all');
    allButton.classList.add('categories__button--active');
}

categoryButtons.forEach((button) => {
    button.addEventListener('click', () => {
        const category = button.dataset.text;

        // Обработка кнопки "All"
        if (category === 'all') {
            // При выборе "All" сбрасываем все остальные выборы
            selectedCategories.clear();
            selectedCategories.add('all');

            // Снимаем активность со всех кнопок
            categoryButtons.forEach((btn) => {
                btn.classList.remove('categories__button--active');
            });

            // Активируем только кнопку "All"
            button.classList.add('categories__button--active');
        } else {
            // Убираем "All" из выбранных если выбираем конкретную категорию
            selectedCategories.delete('all');

            // Находим кнопку "All" и снимаем с нее активность
            const allBtn = document.querySelector('[data-text="all"]');
            if (allBtn) {
                allBtn.classList.remove('categories__button--active');
            }

            // Toggle категории (добавляем/убираем)
            if (selectedCategories.has(category)) {
                selectedCategories.delete(category);
                button.classList.remove('categories__button--active');
            } else {
                selectedCategories.add(category);
                button.classList.add('categories__button--active');
            }

            // Если ничего не выбрано - выбираем "All"
            if (selectedCategories.size === 0) {
                selectedCategories.add('all');
                if (allBtn) allBtn.classList.add('categories__button--active');
            }
        }

        // Фильтруем карточки по выбранным категориям
        filterCardsByMultipleCategories(Array.from(selectedCategories));
    });
});

function filterCardsByMultipleCategories(categories) {
    cardsList.forEach((card) => {
        const cardCategory = card
            .querySelector('.lable-card')
            ?.textContent.trim()
            .toLowerCase();

        // Показываем карточку если:
        // 1. Выбрана категория "all"
        // 2. Категория карточки есть в выбранных категориях
        const shouldShow =
            categories.includes('all') ||
            categories.some((category) =>
                cardCategory.toLowerCase().includes(category.toLowerCase())
            );

        card.style.display = shouldShow ? '' : 'none';
    });
}
