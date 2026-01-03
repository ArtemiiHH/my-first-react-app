// Loop an array using map way 1
// function App() {
//   const animals = ["Snake", "Dragon", "Lion", "Tiger", "Zebra", "Giraffe"];

//   return (
//     <>
//       <h1>Animals: </h1>
//       <ul>
//         {animals.map((animal) => {
//           return <li key={animal}>{animal}</li>;
//         })}
//       </ul>
//     </>
//   );
// }

// export default App;

// Loop an array using map way 2
// function App() {
//   const animals = ["Lion", "Cow", "Snake", "Lizard"];
//   const animalList = animals.map((animal) => <li key={animal}>{animal}</li>);

//   return (
//     <>
//       <h1>Animals:</h1>
//       <ul>{animalList}</ul>
//     </>
//   );
// }

// export default App;

// Conditionally rendering UI
function List(props) {
  return (
    <ul>
      {props.animals.map((animal) => {
        return animal.startsWith("L") ? <li key={animal}>{animal}</li> : null;
      })}
    </ul>
  );
}

function App() {
  const animals = ["Lion", "Cow", "Snake", "Lizard"];

  return (
    <div>
      <h1>Animals: </h1>
      <List animals={animals} />
    </div>
  );
}

export default App;
