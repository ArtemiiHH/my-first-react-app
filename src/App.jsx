function App() {
  const animals = ["Snake", "Dragon", "Lion", "Tiger", "Zebra", "Giraffe"];

  return (
    <>
      <h1>Animals: </h1>
      <ul>
        {animals.map((animal) => {
          return <li key={animal}>{animal}</li>;
        })}
      </ul>
    </>
  );
}

export default App;
