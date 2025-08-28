import Quiz from '../img/quizEUAvsURSS.png';

import { useContext } from 'react';
import { QuizContext } from '../context/quiz';

import './Welcome.css';

const Welcome = () => {
    const [quizState, dispatch] = useContext(QuizContext);
    
    return (
        <div id='welcome'>
            <h1>Seja bem-vindo</h1> 
            <p>Clique no botão abaixo para começar</p>
            <button onClick={() => dispatch({type: "CHANGE_STATE"})}>Iniciar</button>
            <img src={Quiz} alt="Início do Quiz" />   
        </div>
    );
};

export default Welcome;