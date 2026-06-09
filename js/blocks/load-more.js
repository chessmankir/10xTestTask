function renderLoadMoreButton(loadMoreWrapper, visibleCoursesCount, totalCoursesCount) {
    const hasMoreCourses = visibleCoursesCount < totalCoursesCount;

    loadMoreWrapper.classList.toggle('is-hidden', !hasMoreCourses);
}