function Weather({ spMax, spMin, rjMax, rjMin }) {
  return (
    <div>
      <h2>Previsão do Tempo</h2>
      <p>SP: Máx {spMax} - Min {spMin}</p>
      <p>RJ: Máx {rjMax} - Min {rjMin}</p>
    </div>
  );
}

export default Weather;
