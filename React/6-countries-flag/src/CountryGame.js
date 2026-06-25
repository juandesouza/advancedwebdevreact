import React, { useState, useEffect } from 'react';
import FlagQuestion, {QuestionStates} from './FlagQuestion.js';
import shuffle from 'shuffle-array';

const CountryGame = () => {  
  const [countries, setCountries] = useState([]);
  const [options, setOptions] = useState([]);
  const [correctOption, setCorrectOption] = useState(undefined);
  const [questionState, setQuestionState] = useState(QuestionStates.QUESTION);    

  useEffect(() => {
    fetch("https://restcountries.eu/rest/v2/all")
      .then(resp => resp.json())
      .then(countriesUE => {
        const correctOptionUE = Math.floor(Math.random() * countriesUE.length);
        const optionsUE = _getOptions(correctOptionUE, countriesUE);
        setCountries(countriesUE);
        setCorrectOption(correctOptionUE);
        setOptions(optionsUE);
  })}, []);

  const onGuess = answer => {
    let questionStateOG = answer === correctOption ?
                        QuestionStates.ANSWER_CORRECT :
                        QuestionStates.ANSWER_WRONG;
    setQuestionState(questionStateOG);
  }

  const nextQuestion = () => {
    const correctOptionNQ = Math.floor(Math.random() * countries.length);
    const optionsNQ = _getOptions(correctOptionNQ, countries);
    setCorrectOption(correctOptionNQ);
    setOptions(optionsNQ);
    setQuestionState(QuestionStates.QUESTION);    
  }

  const _getOptions = (correctOptionGO, countriesGO) => {
    let optionsGO = [correctOptionGO];
    let tries = 0;
    while (optionsGO.length < 4 && tries < 15) {
      let optionGO = Math.floor(Math.random() * countriesGO.length);
      if (optionsGO.indexOf(optionGO) === -1 ) {
        optionsGO.push(optionGO);
      } else {
        tries++;
      }
    }
    return shuffle(optionsGO);
  };

  let output = <div>Loading...</div>;
  if (correctOption !== undefined) {
    const {flag, name} = countries[correctOption];
    let opts = options.map(opt => {
      return {
        id: opt,
        name: countries[opt].name
      };
    });
    
    output = (
      <FlagQuestion
        answerText={name}
        onGuess={onGuess}
        onNext={nextQuestion}
        options={opts}
        questionState={questionState}
        flag={flag}/>
    );
  }
  return (
    <div style={{marginTop: '15px'}}>
      {output}
    </div>
  );
}

export default CountryGame;
