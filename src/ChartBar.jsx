import { useState } from "react";

export default function ChartBar({ day, amount, chartHeight }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="relative flex flex-col gap-2 items-center justify-end h-full ">
      <div
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={`bar relative text-preset-5 w-9.25 rounded-[3px] hover:cursor-pointer opacity-100 hover:opacity-80 transition duration-500`}
        style={{
          height: `${((amount / chartHeight) * 300).toFixed(0)}%`,
          backgroundColor: `${day === "wed" ? "var(--blue300)" : "var(--red500)"}
          
          `,
        }}
      >
        <div
          className={` ${isHovered ? "opacity-100" : "opacity-0"} absolute w-16 h-10 left-1/2 -translate-x-1/2 -top-12   bg-(--brown950) rounded-lg flex items-center justify-center text-white text-preset-4 transition duration-300 `}
        >
          ${amount}
        </div>
      </div>
      <p className="text-preset-5 text-(--brown400)">{day}</p>
    </div>
  );
}
