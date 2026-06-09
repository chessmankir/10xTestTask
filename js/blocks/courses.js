function getFilteredCourses(courses, activeCategory, searchValue) {
    return courses.filter((course) => {
        const isCategoryMatched =
            activeCategory === 'all' || course.category === activeCategory;

        const isSearchMatched = course.title
            .toLowerCase()
            .includes(searchValue.toLowerCase());

        return isCategoryMatched && isSearchMatched;
    });
}

function renderCourses({
                           coursesGrid,
                           loadMoreWrapper,
                           filteredCourses,
                           visibleCoursesCount,
                       }) {
    const visibleCourses = filteredCourses.slice(0, visibleCoursesCount);

    coursesGrid.innerHTML = visibleCourses
        .map(createCourseCard)
        .join('');

    if (!filteredCourses.length) {
        coursesGrid.innerHTML = `
            <p class="courses__empty">Courses not found</p>
        `;
    }

    renderLoadMoreButton(
        loadMoreWrapper,
        visibleCoursesCount,
        filteredCourses.length
    );
}