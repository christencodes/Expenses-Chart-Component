import { useState } from "react";

export default function ChartBar({ day, amount, chartHeight }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="relative flex flex-col gap-2 items-center justify-end h-full ">
      <div
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={`bar relative text-preset-5 w-9.25 rounded-[3px] hover:cursor-pointer hover:border `}
        style={{
          height: `${((amount / chartHeight) * 300).toFixed(0)}%`,
          backgroundColor: `${day === "wed" ? "var(--blue300)" : "var(--red500)"}`,
        }}
      >
        <div className=" absolute w-18 h-10 right-1/2  bg-(--brown950)"></div>
      </div>
      <p className="text-preset-5 text-(--brown400)">{day}</p>
    </div>
  );
}
