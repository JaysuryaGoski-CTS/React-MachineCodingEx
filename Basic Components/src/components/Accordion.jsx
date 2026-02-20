import { useState } from "react";
export default function Accordion() {
  const [activeIndex, setActiveIndex] = useState(null);

  const items = [
    { title: "Section 1", content: "This is the content of section 1." },
    { title: "Section 2", content: "This is the content of section 2." },
    { title: "Section 3", content: "This is the content of section 3." },
  ];

  const toggleSection = (index) => {
    //If clicked section is already open, close it ; otherwise open it
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div
      style={{ width: "300px", margin: "20px auto", border: "1px solid #ccc" }}
    >
      <h2>Accordion Example</h2>
      {items.map((item, index) => (
        <div key={index}>
          <div
            onClick={() => toggleSection(index)}
            style={{
              cursor: "pointer",
              padding: "10px",
              background: "#f0f0f0",
              borderBottom: "1px solid #ccc",
            }}
          >
            {item.title}
          </div>
          {activeIndex === index && (
            <div style={{ padding: "10px", background: "#fff" }}>
              {item.content}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
