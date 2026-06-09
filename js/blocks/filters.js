function getCategoryCount(categoryId) {
    if (categoryId === 'all') {
        return courses.length;
    }

    return courses.filter((course) => course.category === categoryId).length;
}

function createFilterItem(category, activeCategory) {
    const isActive = category.id === activeCategory;

    return `
        <li class="filters__item">
            <button
                class="filters__button ${isActive ? 'filters__button--active' : ''}"
                type="button"
                data-category="${category.id}"
            >
                ${category.title}
                <sup class="filters__count">${getCategoryCount(category.id)}</sup>
            </button>
        </li>
    `;
}

function renderFilters(filtersElement, activeCategory) {
    filtersElement.innerHTML = categories
        .map((category) => createFilterItem(category, activeCategory))
        .join('');
}