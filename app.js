// app.js
const App = (() => {
    // --- State Management ---
    let state = {
        progress: JSON.parse(localStorage.getItem('udemock_progress')) || [],
        currentCourseId: null,
        currentModuleId: null,
        
        // Quiz state machine variables
        quizQuestions: [],
        quizCurrentIdx: 0,
        quizScore: 0,
        isGrandFinalQuiz: false
    };

    const saveProgress = () => {
        localStorage.setItem('udemock_progress', JSON.stringify(state.progress));
    };

    const navigate = (viewId) => {
        document.querySelectorAll('.view').forEach(el => el.classList.add('hidden'));
        document.getElementById(viewId).classList.remove('hidden');
        if (viewId === 'view-dashboard') state.currentCourseId = null;
        window.scrollTo(0, 0);
    };

    // --- Dashboard ---
    const initDashboard = () => {
        const grid = document.getElementById('course-grid');
        grid.innerHTML = ''; 
        
        db.courses.forEach(course => {
            const card = document.createElement('div');
            card.className = 'course-card';
            card.onclick = () => loadCourse(course.id);
            card.innerHTML = `
                <img src="${course.thumbnail}" alt="${course.title}" class="course-image">
                <h3 class="course-title">${course.title}</h3>
                <p class="course-instructor">${course.instructor}</p>
            `;
            grid.appendChild(card);
        });
    };

    // --- Curriculum Mapping ---
    const loadCourse = (courseId) => {
        state.currentCourseId = courseId;
        const course = db.courses.find(c => c.id === courseId);
        const moduleList = document.getElementById('module-list');
        moduleList.innerHTML = ''; 

        // 1. Render all standard lessons
        course.modules.forEach((mod, index) => {
            const isCompleted = state.progress.includes(mod.id);
            const item = document.createElement('div');
            item.className = `module-item ${isCompleted ? 'completed' : ''}`;
            item.id = `sidebar-${mod.id}`;
            
            item.innerHTML = `
                <div class="mod-info">
                    <div class="mod-title">${index + 1}. ${mod.title}</div>
                    <div class="mod-duration">📺 ${mod.duration}</div>
                </div>
                <div class="checkbox"></div>
            `;
            
            item.onclick = () => playModule(mod, courseId);
            moduleList.appendChild(item);
        });

        // 2. Append Grand Final Quiz row dynamically at the bottom of the sidebar list
        const isGrandCompleted = state.progress.includes(`final_${courseId}`);
        const grandRow = document.createElement('div');
        grandRow.className = `module-item grand-quiz-row ${isGrandCompleted ? 'completed' : ''}`;
        grandRow.id = `sidebar-final_${courseId}`;
        grandRow.style.background = "linear-gradient(to right, #fff4e6, #fff)";
        grandRow.style.borderLeft = "4px solid #f68b1e";
        grandRow.innerHTML = `
            <div class="mod-info">
                <div class="mod-title" style="color: #b4690e; font-weight:700;">🏆 GRAND FINAL EXAM</div>
                <div class="mod-duration">📝 10 Comprehensive Questions</div>
            </div>
            <div class="checkbox" style="border-color: #f68b1e;"></div>
        `;
        grandRow.onclick = () => startGrandQuiz(course);
        moduleList.appendChild(grandRow);

        playModule(course.modules[0], courseId);
        updateProgressBar(courseId);
        navigate('view-course');
    };

    const playModule = (mod, courseId) => {
        state.currentModuleId = mod.id;
        state.isGrandFinalQuiz = false;
        
        document.getElementById('video-player').src = mod.url;
        document.getElementById('current-module-title').innerText = mod.title;
        
        document.querySelectorAll('.module-item').forEach(el => el.classList.remove('active-mod'));
        document.getElementById(`sidebar-${mod.id}`).classList.add('active-mod');

        const btn = document.getElementById('mark-complete-btn');
        btn.style.display = "block";
        if (state.progress.includes(mod.id)) {
            btn.innerText = "Completed";
            btn.className = "btn-primary btn-completed";
            btn.onclick = null;
        } else {
            btn.innerText = "Take Knowledge Check (3 Qs)";
            btn.className = "btn-primary";
            btn.onclick = () => launchQuizFlow(mod.title, 3, mod.id);
        }
    };

    // --- Quiz Controller Routing Pipeline ---
    const launchQuizFlow = async (title, count, targetId, isGrand = false) => {
        const btn = document.getElementById('mark-complete-btn');
        if(!isGrand) {
            btn.innerText = "Fetching AI Assessment Matrix...";
            btn.disabled = true;
        }

        const batch = await QuizEngine.generateQuizBatch(title, count);
        
        state.quizQuestions = batch;
        state.quizCurrentIdx = 0;
        state.quizScore = 0;
        state.isGrandFinalQuiz = isGrand;
        
        if(!isGrand) {
            btn.disabled = false;
            btn.innerText = "Take Knowledge Check (3 Qs)";
        }

        document.getElementById('quiz-title').innerText = isGrand ? "🏆 Grand Final Examination" : `Checkpoint Quiz: ${title}`;
        document.getElementById('quiz-modal').classList.remove('hidden');
        renderCurrentQuizQuestion();
    };

    const startGrandQuiz = (course) => {
        document.querySelectorAll('.module-item').forEach(el => el.classList.remove('active-mod'));
        document.getElementById(`sidebar-final_${course.id}`).classList.add('active-mod');
        
        document.getElementById('video-player').src = ""; // Stop video playback
        document.getElementById('current-module-title').innerText = "🏆 Comprehensive Program Examination";
        document.getElementById('mark-complete-btn').style.display = "none";

        launchQuizFlow(course.title, 10, `final_${course.id}`, true);
    };

    const renderCurrentQuizQuestion = () => {
        const currentQ = state.quizQuestions[state.quizCurrentIdx];
        const questionText = document.getElementById('quiz-question-text');
        const container = document.getElementById('quiz-options-container');
        const feedback = document.getElementById('quiz-feedback');
        const submitBtn = document.getElementById('quiz-submit-btn');

        questionText.innerHTML = `<span style="color: var(--text-muted); font-size:0.9rem; font-weight:500; display:block; margin-bottom:0.5rem;">Question ${state.quizCurrentIdx + 1} of ${state.quizQuestions.length}</span> ${currentQ.question}`;
        container.innerHTML = '';
        feedback.innerText = '';
        
        submitBtn.innerText = "Verify Answer";
        let selectedIdx = null;

        currentQ.options.forEach((opt, idx) => {
            const label = document.createElement('label');
            label.className = "quiz-option-label";
            label.innerHTML = `<input type="radio" name="modal-quiz-opt" value="${idx}"> <span>${opt}</span>`;
            
            label.onclick = () => {
                document.querySelectorAll('#quiz-options-container label').forEach(el => el.classList.remove('selected'));
                label.classList.add('selected');
                selectedIdx = idx;
            };
            container.appendChild(label);
        });

        submitBtn.onclick = () => {
            if (selectedIdx === null) {
                feedback.innerText = "⚠️ Please select an alternative option selection choice slot.";
                feedback.style.color = "#d93025";
                return;
            }

            if (selectedIdx == currentQ.answer) {
                state.quizScore++;
                feedback.innerText = "🎉 Analysis verified! Correct.";
                feedback.style.color = "#137333";
            } else {
                feedback.innerText = `❌ Incorrect tracking evaluation. The correct answer was option item slot value: "${currentQ.options[currentQ.answer]}"`;
                feedback.style.color = "#c5221f";
            }

            submitBtn.innerText = "Proceed Next →";
            submitBtn.onclick = () => {
                state.quizCurrentIdx++;
                if (state.quizCurrentIdx < state.quizQuestions.length) {
                    renderCurrentQuizQuestion();
                } else {
                    evaluateQuizCompletion();
                }
            };
        };
    };

    const evaluateQuizCompletion = () => {
        const modal = document.getElementById('quiz-modal');
        const total = state.quizQuestions.length;
        const passingScore = Math.ceil(total * 0.7); // 70% accuracy hurdle rate threshold constraint
        
        if (state.quizScore >= passingScore) {
            alert(`🎉 Assessment Complete! You scored ${state.quizScore}/${total}. Verification parameters validated successfully!`);
            modal.classList.add('hidden');
            
            if (state.isGrandFinalQuiz) {
                const finalId = `final_${state.currentCourseId}`;
                if (!state.progress.includes(finalId)) state.progress.push(finalId);
                saveProgress();
                document.getElementById(`sidebar-${finalId}`).classList.add('completed');
                updateProgressBar(state.currentCourseId);
            } else {
                if (!state.progress.includes(state.currentModuleId)) state.progress.push(state.currentModuleId);
                saveProgress();
                loadCourse(state.currentCourseId); // Rehydrate layout structures smoothly
            }
        } else {
            alert(`❌ Assessment Failed. You scored ${state.quizScore}/${total}. A min baseline threshold rate of 70% is required. Let's restart the examination.`);
            state.quizCurrentIdx = 0;
            state.quizScore = 0;
            renderCurrentQuizQuestion();
        }
    };

    const updateProgressBar = (courseId) => {
        const course = db.courses.find(c => c.id === courseId);
        
        // Include both lessons + the grand final checkpoint row array in metrics computation
        const totalUnitsCount = course.modules.length + 1; 
        
        let completedCount = course.modules.filter(m => state.progress.includes(m.id)).length;
        if (state.progress.includes(`final_${courseId}`)) completedCount++;
        
        const percent = Math.round((completedCount / totalUnitsCount) * 100);
        
        document.getElementById('progress-percent').innerText = `${percent}%`;
        document.getElementById('progress-bar-fill').style.width = `${percent}%`;

        // The certificate ONLY triggers when the final row module goes green (100% metrics completion status)
        if (percent === 100) {
            setTimeout(() => triggerCertificate(course.title), 600); 
        }
    };

    const triggerCertificate = (courseTitle) => {
        const dateOptions = { year: 'numeric', month: 'long', day: 'numeric' };
        document.getElementById('cert-course-name').innerText = courseTitle;
        document.getElementById('cert-date').innerText = `Issued on ${new Date().toLocaleDateString(undefined, dateOptions)}`;
        document.getElementById('view-certificate').classList.remove('hidden');
    };

    const closeCertificate = () => {
        document.getElementById('view-certificate').classList.add('hidden');
    };

    return { init: () => initDashboard(), navigate, closeCertificate };
})();

document.addEventListener('DOMContentLoaded', App.init);