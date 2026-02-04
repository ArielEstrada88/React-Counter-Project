import React, { useState } from "react";
import "./counter.css";

const Counter = () => {
    const [count, setCount] = useState(0);

    // handle increment of counter
    const handleIncrement = () => {
        setCount((prevCount) => prevCount + 1);
    };

    // handle decrement of the counter
    const handleDecrement = () => {
        setCount((prevCount) => prevCount - 1);
    };

    // handle reset of counter
    const handleReset = () => {
        setCount(0);
    };

    return (
        <div className="container">
            <div>
                <button className="btn btn-3" onClick={handleDecrement}>
                    Minus 1
                </button>

                <button className="btn btn-2" onClick={handleIncrement}>
                    Add 1
                </button>

                <h3 className="counter">Count is {count}</h3>

                <button className="btn btn-3" onClick={handleReset}>
                    Reset Counter
                </button>
            </div>
        </div>
    );
};

export default Counter;
