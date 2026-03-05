import { useState } from "react";
import Chart from "./Chart";
import ChartBar from "./ChartBar";
import data from "/data.json";
import Balance from "./Balance";

function App() {
  const [chartHeight, setChartHeight] = useState(200);

  function updateChartHeight(height) {
    setChartHeight(height);
  }

  console.log(data);

  return (
    <div className="global h-full flex flex-col items-center justify-center gap-6 bg-(--red100) p-10  ">
      <Balance></Balance>
      <Chart updateChartHeight={updateChartHeight}>
        {data.map((info, index) => (
          <ChartBar {...info} key={index} chartHeight={chartHeight} />
        ))}
      </Chart>
    </div>
  );
}

export default App;
