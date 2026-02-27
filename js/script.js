document.addEventListener('DOMContentLoaded', function () {
    // Show/Hide back to top button
    const fabTop = document.getElementById('fab-top');
    if (fabTop) {
        window.addEventListener('scroll', function () {
            if (window.scrollY > 300) {
                fabTop.classList.add('show');
            } else {
                fabTop.classList.remove('show');
            }
        });

        fabTop.addEventListener('click', function (e) {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // Auto Generate TOC
    const contentEl = document.querySelector('.blog-content');
    const tocList = document.getElementById('toc-list');
    const tocTitle = document.getElementById('toc-title');
    const tocToggleIcon = document.getElementById('toc-toggle-icon');

    if (contentEl && tocList) {
        const headings = contentEl.querySelectorAll('h2, h3');
        if (headings.length > 0) {
            headings.forEach((heading, index) => {
                // Generate an ID if it doesn't have one
                if (!heading.id) {
                    heading.id = 'heading-' + index;
                }

                const li = document.createElement('li');
                // Indent H3
                if (heading.tagName.toLowerCase() === 'h3') {
                    li.style.marginLeft = '20px';
                    li.style.listStyleType = 'lower-alpha';
                }

                const a = document.createElement('a');
                a.href = '#' + heading.id;
                a.textContent = heading.textContent;
                // smooth scroll
                a.addEventListener('click', function (e) {
                    e.preventDefault();
                    const target = document.getElementById(heading.id);
                    window.scrollTo({
                        top: target.offsetTop - 80,
                        behavior: 'smooth'
                    });
                });

                li.appendChild(a);
                tocList.appendChild(li);
            });
        }

        // Toggle TOC
        if (tocTitle) {
            // Create Bootstrap collapse instance if needed, but manual class toggle is faster
            tocTitle.addEventListener('click', function () {
                if (tocList.style.display === 'none' || tocList.classList.contains('collapse')) {
                    tocList.style.display = 'block';
                    tocList.classList.remove('collapse');
                    if (tocToggleIcon) tocToggleIcon.classList.replace('fa-chevron-down', 'fa-chevron-up');
                } else {
                    tocList.style.display = 'none';
                    tocList.classList.add('collapse');
                    if (tocToggleIcon) tocToggleIcon.classList.replace('fa-chevron-up', 'fa-chevron-down');
                }
            });
            // Initial state
            tocList.style.display = 'block';
        }
    }
});
