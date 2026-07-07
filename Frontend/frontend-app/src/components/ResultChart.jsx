import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

function ResultChart({ result }) {
  const data = [
    { name: "Min", value: result.minTime },
    { name: "Max", value: result.maxTime },
    { name: "Avg", value: result.avgTime },
  ];

  return (
    <BarChart width={400} height={300} data={data}>
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="name" />
      <YAxis />
      <Tooltip />
      <Bar dataKey="value" />
    </BarChart>
  );
}

export default ResultChart;
