import { useContext } from "react";
import { QuizContext } from "../context/quiz";
import Options from "./Options";
import './Questions.css';

const Questions = () => {
    const [quizState, dispatch] = useContext(QuizContext);
    const currentQuestion = quizState.questions[quizState.currentQuestion];

    const onSelectOption = (option) => {
        dispatch({ 
            type: "CHECK_ANSWER", 
            payload: { answer: currentQuestion.answer, option } 
        });
    };

    const handleHelp = () => {
        dispatch({ type: "SHOW_HELP" });
    };

    return ( 
        <div id="questions">
            <p>Pergunta {quizState.currentQuestion + 1} de {quizState.questions.length}</p>
            <h2>{currentQuestion.question}</h2>
            
            {/* Exibir dica se disponível */}
            {quizState.help && (
                <div className="help-container">
                    <p className="help-text">💡 Dica: {quizState.helpText}</p>
                </div>
            )}
            
            <div id="options-container">
                {currentQuestion.options.map((option, index) => (
                    <Options 
                        option={option} 
                        key={index} 
                        answer={currentQuestion.answer}
                        selectOption={() => onSelectOption(option)}
                    />
                ))}
            </div>
            
            <div className="actions-container">
                {!quizState.help && !quizState.answerSelected && (
                    <button 
                        className="help-button" 
                        onClick={handleHelp}
                    >
                        Preciso de uma dica
                    </button>
                )}
                
                {quizState.answerSelected && (
                    <button 
                        className="next-button" 
                        onClick={() => dispatch({ type: "CHANGE_QUESTION"})}
                    >
                        Próxima Pergunta
                    </button>
                )}
            </div>
        </div>
     );
}

export default Questions;