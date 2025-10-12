import React, { useState } from "react";
import data from "./data";
import "./style.css";

// single selection

const Accordion = () => {
  const [selected, setSelected] = useState(null);
  const [multiSelect, setMultiSelect] = useState(false);
  const [selectedItems, setSelectedItems] = useState([]);

  const handleSingleSelection = (id) => {
    setSelectedItems([]);
    setSelected(id === selected ? null : id);
  };

  function handleMultiSelection(id) {
    setSelected(null);
    let items = [...selectedItems];
    if (items.includes(id)) {
      items = items.filter((item) => item !== id);
    } else {
      items.push(id);
    }
    setSelectedItems(items);
    // setSelected(id);
  }

  return (
    <section>
      <div className="wrapper">
        <h1>Accordion</h1>

        <button
          className={multiSelect && "btn"}
          onClick={() => setMultiSelect(!multiSelect)}
        >
          {multiSelect ? "Return to Normal" : "Enable Multiselection"}
        </button>
        <div className="accordion">
          {data && data.length > 0 ? (
            data.map((dataItem) => (
              <div key={dataItem.id} className="item">
                <div
                  onClick={
                    multiSelect
                      ? () => handleMultiSelection(dataItem.id)
                      : () => handleSingleSelection(dataItem.id)
                  }
                  className="title"
                >
                  <h3>{dataItem.question}</h3>
                  <span>+</span>
                </div>
                {selected === dataItem.id ||
                selectedItems.indexOf(dataItem.id) !== -1 ? (
                  <div className="answer">{dataItem.answer}</div>
                ) : null}
              </div>
            ))
          ) : (
            <div>No data found!</div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Accordion;
