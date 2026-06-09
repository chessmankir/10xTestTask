const filtersElement = document.querySelector('#filters');
const coursesGrid = document.querySelector('#coursesGrid');
const searchInput = document.querySelector('#courseSearch');
const loadMoreWrapper = document.querySelector('#loadMoreWrapper');
const loadMoreButton = document.querySelector('#loadMoreButton');

const COURSES_PER_PAGE = 9;

let activeCategory = 'all';
let searchValue = '';
let visibleCoursesCount = COURSES_PER_PAGE;

function resetVisibleCoursesCount() {
    visibleCoursesCount = COURSES_PER_PAGE;
}

function updatePage() {
    const filteredCourses = getFilteredCourses(
        courses,
        activeCategory,
        searchValue
    );

    renderFilters(filtersElement, activeCategory);

    renderCourses({
        coursesGrid,
        loadMoreWrapper,
        filteredCourses,
        visibleCoursesCount,
    });
}

filtersElement.addEventListener('click', (event) => {
    const button = event.target.closest('.filters__button');

    if (!button) {
        return;
    }

    activeCategory = button.dataset.category;
    resetVisibleCoursesCount();

    updatePage();
});

searchInput.addEventListener('input', (event) => {
    searchValue = event.target.value.trim();
    resetVisibleCoursesCount();

    updatePage();
});

loadMoreButton.addEventListener('click', () => {
    visibleCoursesCount += COURSES_PER_PAGE;

    updatePage();
});

updatePage();