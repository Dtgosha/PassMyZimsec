document.addEventListener('DOMContentLoaded', () => {
    // State
    const state = {
        currentView: 'dashboard', // 'dashboard' or 'subject'
        currentSubjectId: null,
        progress: JSON.parse(localStorage.getItem('passmyzimsec-progress')) || {
            topicsViewed: [],
            quizzesDone: [],
            recentActivity: null
        }
    };

    // DOM Elements
    const elements = {
        navDashboard: document.getElementById('nav-dashboard'),
        navLogo: document.getElementById('nav-logo'),
        viewDashboard: document.getElementById('view-dashboard'),
        viewSubject: document.getElementById('view-subject'),
        subjectCardsOLevel: document.getElementById('olevel-cards'),
        subjectCardsALevel: document.getElementById('alevel-cards'),
        recentActivity: document.getElementById('recent-activity'),
        statTopics: document.getElementById('stat-topics'),
        statQuizzes: document.getElementById('stat-quizzes'),
        
        // Subject View
        subjectBanner: document.getElementById('subject-banner'),
        subjectTitle: document.getElementById('subject-title'),
        subjectDesc: document.getElementById('subject-desc'),
        btnBack: document.getElementById('btn-back'),
        subjectContentArea: document.getElementById('subject-content-area'),
        viewToggles: document.querySelectorAll('.toggle-btn')
    };

    // Initialization
    function init() {
        renderDashboard();
        renderSubjectCards();
        setupEventListeners();
    }

    // Save state
    function saveProgress() {
        localStorage.setItem('passmyzimsec-progress', JSON.stringify(state.progress));
        updateDashboardStats();
    }

    function recordActivity(activityText) {
        state.progress.recentActivity = activityText;
        saveProgress();
    }

    // Navigation
    function navigateTo(viewId) {
        document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
        document.getElementById(`view-${viewId}`).classList.add('active');
        state.currentView = viewId;

        if (viewId === 'dashboard') {
            renderDashboard();
        }
    }

    function setupEventListeners() {
        elements.navDashboard.addEventListener('click', () => navigateTo('dashboard'));
        elements.navLogo.addEventListener('click', (e) => {
            e.preventDefault();
            navigateTo('dashboard');
        });
        elements.btnBack.addEventListener('click', () => navigateTo('dashboard'));

        elements.viewToggles.forEach(btn => {
            btn.addEventListener('click', (e) => {
                elements.viewToggles.forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                renderSubjectContent(e.target.dataset.view);
            });
        });
    }

    // Dashboard Rendering
    function renderDashboard() {
        updateDashboardStats();
        
        if (state.progress.recentActivity) {
            elements.recentActivity.innerHTML = `
                <div style="display:flex; align-items:center; gap: 1rem;">
                    <div style="font-size:2rem;">⏱️</div>
                    <div>
                        <h4 style="margin:0">Last Interacted With</h4>
                        <p style="margin:0; color:var(--text-muted);">${state.progress.recentActivity}</p>
                    </div>
                </div>
            `;
        }
    }

    function updateDashboardStats() {
        elements.statTopics.textContent = state.progress.topicsViewed.length;
        elements.statQuizzes.textContent = state.progress.quizzesDone.length;
    }

    function renderSubjectCards() {
        elements.subjectCardsOLevel.innerHTML = '';
        elements.subjectCardsALevel.innerHTML = '';
        
        Object.values(subjectsData).forEach(subject => {
            const card = document.createElement('div');
            card.className = 'subject-card';
            card.style.setProperty('--subject-color', subject.color);
            card.innerHTML = `
                <div class="subject-icon">${subject.icon}</div>
                <h3>${subject.name}</h3>
                <p>${subject.topics.length} Topics</p>
            `;
            card.addEventListener('click', () => openSubject(subject.id));
            
            if (subject.level === 'O') {
                elements.subjectCardsOLevel.appendChild(card);
            } else if (subject.level === 'A') {
                elements.subjectCardsALevel.appendChild(card);
            }
        });
    }

    // Subject View Rendering
    function openSubject(subjectId) {
        state.currentSubjectId = subjectId;
        const subject = subjectsData[subjectId];
        
        // Update header
        elements.subjectBanner.style.background = `linear-gradient(135deg, ${subject.color}, #1e293b)`;
        elements.subjectTitle.textContent = subject.name;
        elements.subjectDesc.textContent = subject.description;

        recordActivity(`Viewed ${subject.name}`);

        // Default to topic view
        elements.viewToggles[0].classList.add('active');
        elements.viewToggles[1].classList.remove('active');
        
        renderSubjectContent('topic');
        navigateTo('subject');
    }

    function renderSubjectContent(viewType) {
        const subject = subjectsData[state.currentSubjectId];
        elements.subjectContentArea.innerHTML = '';

        if (viewType === 'topic') {
            subject.topics.forEach((topic, index) => {
                const isViewed = state.progress.topicsViewed.includes(topic.id);
                
                const topicItem = document.createElement('div');
                topicItem.className = 'topic-item';
                topicItem.innerHTML = `
                    <div class="topic-header" data-topic="${topic.id}">
                        <h3>${topic.title}</h3>
                        <span class="topic-status ${isViewed ? 'status-read' : 'status-unread'}">
                            ${isViewed ? '✓ Read' : 'Unread'}
                        </span>
                    </div>
                    <div class="topic-body" style="display:none;">
                        <div class="topic-tabs">
                            <button class="tab-btn active" data-tab="notes">Notes</button>
                            <button class="tab-btn" data-tab="papers">Past Papers</button>
                            <button class="tab-btn" data-tab="quiz">Quiz</button>
                        </div>
                        <div class="tab-content active" data-content="notes">
                            <div class="notes-content">${topic.notes}</div>
                        </div>
                        <div class="tab-content" data-content="papers">
                            <ul class="paper-list">
                                ${topic.papers.map(p => `
                                    <li class="paper-item">
                                        <span>${p.name}</span>
                                        <a href="${p.link}" target="_blank">Download PDF</a>
                                    </li>
                                `).join('') || '<p>No papers available for this topic yet.</p>'}
                            </ul>
                        </div>
                        <div class="tab-content" data-content="quiz">
                            <div class="quiz-container" id="quiz-${topic.id}"></div>
                        </div>
                    </div>
                `;

                // Accordion logic
                const header = topicItem.querySelector('.topic-header');
                const body = topicItem.querySelector('.topic-body');
                header.addEventListener('click', () => {
                    const isOpen = body.style.display === 'block';
                    document.querySelectorAll('.topic-body').forEach(b => b.style.display = 'none');
                    body.style.display = isOpen ? 'none' : 'block';
                    
                    if (!isOpen && !isViewed) {
                        state.progress.topicsViewed.push(topic.id);
                        saveProgress();
                        header.querySelector('.topic-status').className = 'topic-status status-read';
                        header.querySelector('.topic-status').textContent = '✓ Read';
                        recordActivity(`Studied ${subject.name} - ${topic.title}`);
                    }
                });

                // Tabs logic
                const tabBtns = topicItem.querySelectorAll('.tab-btn');
                const tabContents = topicItem.querySelectorAll('.tab-content');
                tabBtns.forEach((btn, i) => {
                    btn.addEventListener('click', () => {
                        tabBtns.forEach(b => b.classList.remove('active'));
                        tabContents.forEach(c => c.classList.remove('active'));
                        btn.classList.add('active');
                        tabContents[i].classList.add('active');

                        if (btn.dataset.tab === 'quiz') {
                            renderQuiz(`quiz-${topic.id}`, topic);
                        }
                    });
                });

                elements.subjectContentArea.appendChild(topicItem);
            });
        } else if (viewType === 'year') {
            // Aggregate all papers by year
            const yearMap = {};
            subject.topics.forEach(topic => {
                topic.papers.forEach(paper => {
                    if (!yearMap[paper.year]) yearMap[paper.year] = [];
                    yearMap[paper.year].push({ ...paper, topic: topic.title });
                });
            });

            const sortedYears = Object.keys(yearMap).sort((a, b) => b - a);

            if (sortedYears.length === 0) {
                elements.subjectContentArea.innerHTML = '<p class="text-muted">No past papers available yet.</p>';
            }

            sortedYears.forEach(year => {
                const yearCard = document.createElement('div');
                yearCard.className = 'topic-item';
                yearCard.innerHTML = `
                    <div class="topic-header" style="background:var(--bg-color)">
                        <h3>${year}</h3>
                    </div>
                    <div class="padding: 1.5rem;">
                        <ul class="paper-list" style="padding: 1rem;">
                            ${yearMap[year].map(p => `
                                <li class="paper-item">
                                    <span>${p.name} <small class="text-muted">(${p.topic})</small></span>
                                    <a href="${p.link}">Download PDF</a>
                                </li>
                            `).join('')}
                        </ul>
                    </div>
                `;
                elements.subjectContentArea.appendChild(yearCard);
            });
        }
    }

    // Quiz Rendering
    function renderQuiz(containerId, topic) {
        const container = document.getElementById(containerId);
        if (container.dataset.rendered) return; // Prevent re-rendering
        
        container.innerHTML = '';
        
        if (!topic.quiz || topic.quiz.length === 0) {
            container.innerHTML = '<p>No quiz available for this topic yet.</p>';
            return;
        }

        topic.quiz.forEach((q, qIndex) => {
            const qBlock = document.createElement('div');
            qBlock.className = 'question-block';
            qBlock.innerHTML = `
                <div class="question-text">${qIndex + 1}. ${q.q}</div>
                <div class="options-list" id="opts-${topic.id}-${qIndex}">
                    ${q.options.map((opt, oIndex) => `
                        <button class="option-btn" data-index="${oIndex}">${opt}</button>
                    `).join('')}
                </div>
            `;

            container.appendChild(qBlock);

            const options = qBlock.querySelectorAll('.option-btn');
            options.forEach(btn => {
                btn.addEventListener('click', (e) => {
                    if (qBlock.dataset.answered) return;
                    
                    const selectedIdx = parseInt(e.target.dataset.index);
                    const isCorrect = selectedIdx === q.answer;

                    options.forEach((optBtn, idx) => {
                        optBtn.disabled = true;
                        if (idx === q.answer) {
                            optBtn.classList.add('correct');
                        } else if (idx === selectedIdx && !isCorrect) {
                            optBtn.classList.add('incorrect');
                        }
                    });

                    qBlock.dataset.answered = "true";

                    // Track quiz completion if all questions answered
                    const allBlocks = container.querySelectorAll('.question-block');
                    const answeredCount = Array.from(allBlocks).filter(b => b.dataset.answered).length;
                    
                    if (answeredCount === topic.quiz.length) {
                        if (!state.progress.quizzesDone.includes(topic.id)) {
                            state.progress.quizzesDone.push(topic.id);
                            saveProgress();
                        }
                    }
                });
            });
        });

        container.dataset.rendered = "true";
    }

    // Start
    init();
});
