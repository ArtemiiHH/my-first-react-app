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

// Conditionally rendering UI (using ternary)
// function List(props) {
//   return (
//     <ul>
//       {props.animals.map((animal) => {
//         return animal.startsWith("L") ? <li key={animal}>{animal}</li> : null;
//       })}
//     </ul>
//   );
// }

// function App() {
//   const animals = ["Lion", "Cow", "Snake", "Lizard"];

//   return (
//     <div>
//       <h1>Animals: </h1>
//       <List animals={animals} />
//     </div>
//   );
// }

// export default App;

// Conditionally rendering UI (using &&)
// function List(props) {
//   return (
//     <ul>
//       {props.animals.map((animal) => {
//         return animal.startsWith("L") && <li key={animal}>{animal}</li>;
//       })}
//     </ul>
//   );
// }

// function App() {
//   const animals = ["Lion", "Cow", "Snake", "Lizard"];

//   return (
//     <div>
//       <h1>Animals: </h1>
//       <List animals={animals} />
//     </div>
//   );
// }

// export default App;

// Conditionally rendering UI (using if/else)
// function List(props) {
//   if (!props.animals) {
//     return <div>Loading...</div>;
//   }

//   if (props.animals.length === 0) {
//     return <div>There are no animals in the list!</div>;
//   }

//   return (
//     <ul>
//       {props.animals.map((animal) => {
//         return <li key={animal}>{animal}</li>;
//       })}
//     </ul>
//   );
// }

// function App() {
//   const animals = [];

//   return (
//     <div>
//       <h1>Animals: </h1>
//       <List animals={animals} />
//     </div>
//   );
// }

// export default App;

// Conditionally rendering UI (using ternary/more complex version)
// function List(props) {
//   return (
//     <>
//       {!props.animals ? (
//         <div>Loading...</div>
//       ) : props.animals.length > 0 ? (
//         <ul>
//           {props.animals.map((animal) => {
//             return <li key={animal}>{animal}</li>;
//           })}
//         </ul>
//       ) : (
//         <div>There are no animals in the list!</div>
//       )}
//     </>
//   );
// }

// function App() {
//   const animals = [];

//   return (
//     <div>
//       <h1>Animals: </h1>
//       <List animals={animals} />
//     </div>
//   );
// }

// export default App;

function Item({ name, isPacked }) {
  let itemContent = name;
  if (isPacked) {
    itemContent = <del>{name + " ✅"}</del>;
  }
  return <li className="item">{itemContent}</li>;
}

export default function PackingList() {
  return (
    <section>
      <h1>Sally Ride's Packing List</h1>
      <ul>
        <Item isPacked={true} name="Space suit" />
        <Item isPacked={true} name="Helmet with a golden leaf" />
        <Item isPacked={false} name="Photo of Tam" />
      </ul>
    </section>
  );
}
