function getBadgeClass(category) {
    return `course-card__badge--${category}`;
}

function createCourseCard(course) {
    return `
        <article class="course-card">
            <div class="course-card__image">
                <img
                    class="course-card__img"
                    src="${course.imgSrc}"
                    alt="${course.title}"
                >
            </div>

            <div class="course-card__content">
                <span class="course-card__badge ${getBadgeClass(course.category)}">
                    ${course.categoryName}
                </span>

                <h2 class="course-card__title">
                    ${course.title}
                </h2>

                <div class="course-card__info">
                    <span class="course-card__price">$${course.price}</span>
                    <span class="course-card__divider"></span>
                    <span class="course-card__speaker">by ${course.author}</span>
                </div>
            </div>
        </article>
    `;
}