import { useState } from "react";
import "./Form.css";

function Form() {

  const [questions, setQuestions] = useState([
    {
      id: Date.now(),
      title: "Untitled Question",
      type: "radio",
      options: ["Option 1"]
    }
  ]);

  const addQuestion = () => {
    const newQ = {
      id: Date.now(),
      title: "Untitled Question",
      type: "radio",
      options: ["Option 1"]
    };

    setQuestions(prev => [...prev, newQ]);
  };

  const updateQuestionTitle = (id, value) => {
    setQuestions(prev =>
      prev.map(q => q.id === id ? { ...q, title: value } : q)
    );
  };

  const changeType = (id, type) => {
    setQuestions(prev =>
      prev.map(q =>
        q.id === id
          ? { ...q, type, options: type === "text" ? [] : ["Option 1"] }
          : q
      )
    );
  };

  const addOption = (id) => {
    setQuestions(prev =>
      prev.map(q => {
        if (q.id === id) {
          return {
            ...q,
            options: [...q.options, "Option " + (q.options.length + 1)]
          };
        }
        return q;
      })
    );
  };

  const updateOption = (qid, index, value) => {
    setQuestions(prev =>
      prev.map(q => {
        if (q.id === qid) {
          const newOptions = [...q.options];
          newOptions[index] = value;
          return { ...q, options: newOptions };
        }
        return q;
      })
    );
  };

  const deleteQuestion = (id) => {
    setQuestions(prev => prev.filter(q => q.id !== id));
  };

  return (
    <div className="form-container">

      <h1
        className="form-title"
        contentEditable
        suppressContentEditableWarning
      >
        Untitled Form
      </h1>

      {questions.map(q => (

        <div className="question-card" key={q.id}>

          <div className="question-header">

            <input
              className="question-input"
              value={q.title}
              onChange={(e) => updateQuestionTitle(q.id, e.target.value)}
            />

            <select
              className="question-type"
              value={q.type}
              onChange={(e) => changeType(q.id, e.target.value)}
            >
              <option value="radio">Multiple Choice</option>
              <option value="checkbox">Checkbox</option>
              <option value="text">Short Answer</option>
            </select>

          </div>

          {/* TEXT */}
          {q.type === "text" && (
            <input
              className="short-answer"
              placeholder="Short answer text"
              disabled
            />
          )}

          {/* RADIO / CHECKBOX */}
          {(q.type === "radio" || q.type === "checkbox") && (

            <div className="options-area">

              {q.options.map((opt, i) => (
                <div className="option-row" key={i}>

                  <input
                    type={q.type}
                    disabled
                  />

                  <input
                    className="option-input"
                    value={opt}
                    onChange={(e) =>
                      updateOption(q.id, i, e.target.value)
                    }
                  />

                </div>
              ))}

              <button
                className="add-option"
                onClick={() => addOption(q.id)}
              >
                + Add option
              </button>

            </div>

          )}

          <button
            className="delete-btn"
            onClick={() => deleteQuestion(q.id)}
          >
            Delete Question
          </button>

        </div>
      ))}

      <button
        className="add-question"
        onClick={addQuestion}
      >
        + Add Question
      </button>

    </div>
  );
}

export default Form;