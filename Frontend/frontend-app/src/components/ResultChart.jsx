import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Cell,
    LabelList,
} from "recharts";

function ResultChart({ result }) {
    const data = [
        {
            name: "Minimum",
            time: result.minTime,
            color: "#4ade80",
        },
        {
            name: "Average",
            time: result.averageTime,
            color: "#60a5fa",
        },
        {
            name: "Maximum",
            time: result.maxTime,
            color: "#fbbf24",
        },
    ];

    return (
        <div style={{ width: "100%", height: 320 }}>
            <ResponsiveContainer width="100%" height="100%">
                <BarChart
                    data={data}
                    margin={{
                        top: 30,
                        right: 15,
                        left: 0,
                        bottom: 10,
                    }}
                >
                    <CartesianGrid
                        strokeDasharray="4 4"
                        stroke="#334155"
                        vertical={false}
                    />

                    <XAxis
                        dataKey="name"
                        stroke="#94a3b8"
                        tickLine={false}
                        axisLine={false}
                    />

                    <YAxis
                        stroke="#94a3b8"
                        tickLine={false}
                        axisLine={false}
                        tickFormatter={(value) => `${value} ms`}
                        domain={[0, "auto"]}
                        width={75}
                    />

                    <Tooltip
                        cursor={{ fill: "#ffffff08" }}
                        contentStyle={{
                            backgroundColor: "#0b1120",
                            border: "1px solid #334155",
                            borderRadius: "10px",
                        }}
                        labelStyle={{ color: "#e2e8f0" }}
                        itemStyle={{ color: "#e2e8f0" }}
                        formatter={(value) => [
                            `${value} ms`,
                            "Latency",
                        ]}
                    />

                    <Bar
                        dataKey="time"
                        radius={[6, 6, 0, 0]}
                        maxBarSize={85}
                        animationDuration={1000}
                    >
                        {data.map((entry) => (
                            <Cell
                                key={entry.name}
                                fill={entry.color}
                            />
                        ))}

                        <LabelList
                            dataKey="time"
                            position="top"
                            fill="#cbd5e1"
                            formatter={(value) => `${value} ms`}
                            fontSize={12}
                        />
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
}

export default ResultChart;