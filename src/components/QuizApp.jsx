import React, { useState } from "react";
import Question from "./Question";
import ScoreBoard from "./ScoreBoard";
import AnswerFeedback from "./AnswerFeedback";
import "../App.css";

const QuizApp = () => {
    const quizData = [
        {
            question: "What is the capital of Lagos State?",
            options: ["Lagos Island", "Ikeja", "Victoria Island", "Lekki"],
            correct: "Ikeja",
        },
        {
            question: "What is the capital of Oyo State?",
            options: ["Ibadan", "Ogbomoso", "Iseyin", "Saki"],
            correct: "Ibadan",
        },
        {
            question: "What is the capital of Ogun State?",
            options: ["Abeokuta", "Ijebu Ode", "Sagamu", "Ota"],
            correct: "Abeokuta",
        },
        {
            question: "What is the capital of Kaduna State?",
            options: ["Zaria", "Kafanchan", "Kaduna", "Birnin Gwari"],
            correct: "Kaduna",
        },
        {
            question: "What is the capital of Rivers State?",
            options: ["Bonny", "Port Harcourt", "Eleme", "Opobo"],
            correct: "Port Harcourt",
        },
    ];

    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [score, setScore] = useState(0);
    const [feedback, setFeedback] = useState("");
    const [quizEnded, setQuizEnded] = useState(false);

    const handleAnswer = (selected) => {
        const correctAnswer = quizData[currentQuestion].correct;
        if (selected === correctAnswer) {
            setScore(score + 1);
            setFeedback("Correct!");
        } else {
            setFeedback(`Wrong! Correct answer: ${correctAnswer}`);
        }

        setTimeout(() => {
            if (currentQuestion + 1 < quizData.length) {
                setCurrentQuestion(currentQuestion + 1);
                setFeedback("");
            } else {
                setQuizEnded(true);
            }
        }, 1200);
    };

    const restartQuiz = () => {
        setCurrentQuestion(0);
        setScore(0);
        setFeedback("");
        setQuizEnded(false);
    };

    return (
        <div className="quiz-container">
            <h1>Nigerian States Quiz 🇳🇬</h1>
            <ScoreBoard score={score} total={quizData.length} />

            {!quizEnded ? (
                <>
                    <Question
                        data={quizData[currentQuestion]}
                        number={currentQuestion + 1}
                        total={quizData.length}
                        onAnswer={handleAnswer}
                    />
                    <AnswerFeedback feedback={feedback} />
                </>
            ) : (
                <div className="quiz-end">
                    <h2>Quiz Completed</h2>
                    <p>
                        Final Score: <strong>{score}</strong> / {quizData.length}
                    </p>
                    <button className="restart-btn" onClick={restartQuiz}>
                        Restart Quiz
                    </button>
                </div>
            )}
        </div>
    );
};

export default QuizApp;
