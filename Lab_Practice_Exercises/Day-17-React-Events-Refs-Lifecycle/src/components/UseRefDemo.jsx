import { useRef, useState } from 'react';

function UseRefDemo() {
  const inputRef = useRef(null);
  const boxRef = useRef(null);
  const [capturedValue, setCapturedValue] = useState('');
  const [domInfo, setDomInfo] = useState('');

  const handleFocus = () => {
    inputRef.current?.focus();
  };

  const handleReadValue = () => {
    setCapturedValue(inputRef.current?.value || '(empty)');
  };

  const handleHighlightBox = () => {
    if (!boxRef.current) return;
    boxRef.current.classList.toggle('highlighted');
    const rect = boxRef.current.getBoundingClientRect();
    setDomInfo(
      `Box width: ${Math.round(rect.width)}px, height: ${Math.round(rect.height)}px`
    );
  };

  return (
    <section className="panel">
      <h2>useRef Hook Demo</h2>
      <p className="muted">
        Focuses an input, reads uncontrolled input values, and inspects/mutates a DOM element.
      </p>

      <div className="inline-form">
        <input
          ref={inputRef}
          type="text"
          defaultValue="WTN-Student-101"
          placeholder="Type something..."
        />
        <button type="button" onClick={handleFocus}>
          Focus Input
        </button>
        <button type="button" className="secondary" onClick={handleReadValue}>
          Read Value
        </button>
      </div>

      {capturedValue && (
        <p className="info-banner">
          Read via <code>inputRef.current.value</code>: <strong>{capturedValue}</strong>
        </p>
      )}

      <div ref={boxRef} className="dom-box">
        <span>Target DOM Element (accessed via boxRef)</span>
        <button type="button" onClick={handleHighlightBox}>
          Toggle Highlight &amp; Measure
        </button>
      </div>

      {domInfo && <p className="muted">{domInfo}</p>}
    </section>
  );
}

export default UseRefDemo;
