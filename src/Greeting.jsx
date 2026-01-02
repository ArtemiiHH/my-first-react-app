import React from "react";
import ReactDOM from "react-dom";

function Greet(props) {
  return <h2>Hello, {props.name}!</h2>;
}

ReactDOM.render(<Greet name="Alice" />, document.getElementById("root"));

export default Greeting;
