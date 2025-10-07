// Updated script.js - Removed community functions
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenu = document.getElementById('mobile-menu');
    const navMenu = document.querySelector('.nav-menu');

    if (mobileMenu) {
        mobileMenu.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
    }

    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
        navMenu.classList.remove('active');
    }));

    // Newsletter form submission
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Thank you for subscribing! Check your email for confirmation.');
            this.reset();
        });
    }

    // Contact form submission (now in footer)
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Message sent! We\'ll get back to you soon.');
            this.reset();
        });
    }

    // Quiz variables
    let currentQuizType = '';
    let currentQuestion = 0;
    let userAnswers = [];
    let score = 0;

    // ED Quiz Questions
    const edQuestions = [
        {
            question: "Over the past 6 months, how often have you had trouble getting or keeping an erection sufficient for sexual activity?",
            options: ["Never or almost never", "A few times (less than half the time)", "Sometimes (about half the time)", "Most times (more than half the time)", "Almost always or always"],
            scores: [0, 1, 2, 3, 4]  // Higher score for more frequent issues
        },
        {
            question: "When you have had erections, how often have they been hard enough for penetration (entering your partner)?",
            options: ["Never or almost never", "A few times (less than half the time)", "Sometimes (about half the time)", "Most times (more than half the time)", "Almost always or always"],
            scores: [4, 3, 2, 1, 0]  // Reverse: lower frequency of success = higher risk
        },
        {
            question: "Have you noticed a decrease in your interest in sex over the past year?",
            options: ["No", "Slightly", "Moderately", "Significantly"],
            scores: [0, 1, 2, 3]
        },
        {
            question: "Do you have any diagnosed conditions like diabetes, high blood pressure, or heart disease?",
            options: ["No", "Yes, one", "Yes, more than one"],
            scores: [0, 2, 3]
        },
        {
            question: "What is your age group? (ED risk increases with age)",
            options: ["Under 40", "40-59", "60 or older"],
            scores: [0, 1, 2]
        }
    ];

    // Start Quiz Function
    window.startQuiz = function(type) {
        if (type !== 'ed') {
            alert('Coming soon: Quiz for ' + type.toUpperCase());
            return;
        }
        currentQuizType = type;
        currentQuestion = 0;
        userAnswers = [];
        score = 0;
        document.getElementById('quizModal').style.display = 'block';
        showQuestion();
    };

    // Close Quiz
    window.closeQuiz = function() {
        document.getElementById('quizModal').style.display = 'none';
        document.getElementById('quizResult').style.display = 'none';
        document.getElementById('quizOptions').innerHTML = '';
        document.getElementById('nextBtn').disabled = true;
    };

    // Show Current Question
    function showQuestion() {
        const questions = edQuestions;
        const q = questions[currentQuestion];
        document.getElementById('quizTitle').textContent = 'ED Risk Screener';
        document.getElementById('quizQuestion').textContent = q.question;
        const optionsDiv = document.getElementById('quizOptions');
        optionsDiv.innerHTML = '';
        q.options.forEach((option, index) => {
            const btn = document.createElement('button');
            btn.className = 'option-btn';
            btn.textContent = option;
            btn.onclick = () => selectOption(index, btn);
            optionsDiv.appendChild(btn);
        });
        updateProgress();
        document.getElementById('progressText').textContent = `Question ${currentQuestion + 1} of ${questions.length}`;
        document.getElementById('nextBtn').style.display = 'block';
        document.getElementById('quizResult').style.display = 'none';
    }

    // Select Option
    function selectOption(index, btn) {
        // Deselect others
        document.querySelectorAll('.option-btn').forEach(b => b.classList.remove('selected'));
        // Select this one
        btn.classList.add('selected');
        // Store answer
        userAnswers[currentQuestion] = index;
        score += edQuestions[currentQuestion].scores[index];
        // Enable next
        document.getElementById('nextBtn').disabled = false;
    }

    // Next Question
    window.nextQuestion = function() {
        if (currentQuestion < edQuestions.length - 1) {
            currentQuestion++;
            showQuestion();
        } else {
            showResults();
        }
    };

    // Update Progress Bar
    function updateProgress() {
        const progress = ((currentQuestion) / edQuestions.length) * 100;
        document.getElementById('progressFill').style.width = progress + '%';
    }

    // Show Results
    function showResults() {
        document.getElementById('quizOptions').innerHTML = '';
        document.getElementById('nextBtn').style.display = 'none';
        const resultDiv = document.getElementById('quizResult');
        resultDiv.style.display = 'block';

        let title, text;
        if (score <= 5) {
            title = 'Low Risk';
            text = "Based on your answers, your risk for ED appears low. Keep up with healthy habits like exercise and balanced diet to maintain vitality. Remember, this is not a diagnosis.";
        } else if (score <= 10) {
            title = 'Moderate Risk';
            text = "Your responses suggest a moderate risk for ED. Lifestyle changes like stress management and regular check-ups can make a big difference. Consider discussing with a doctor.";
        } else {
            title = 'Higher Risk';
            text = "Your answers indicate a higher risk for ED. This is common and treatable—reach out to a healthcare professional for personalized advice. You're taking a great step by starting here.";
        }

        document.getElementById('resultTitle').textContent = title;
        document.getElementById('resultText').textContent = text;
    }

    // Close modal on outside click
    window.onclick = function(event) {
        const modal = document.getElementById('quizModal');
        if (event.target === modal) {
            closeQuiz();
        }
    };

    // Placeholder functions for other tools
    window.openJournal = function() {
        alert('Opening Symptom Journal... (Placeholder - Use localStorage for persistence)');
    };

    window.viewTracker = function() {
        alert('Viewing Progress Tracker... (Placeholder - Integrate charting library)');
    };
});