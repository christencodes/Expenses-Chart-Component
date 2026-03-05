import { useEffect, useRef } from "react";

export default function Chart({ children, updateChartHeight }) {
  const chartRef = useRef(null);

  const observer = new ResizeObserver((entries) => {
    //do something in here
    console.log(entries);
  });

  useEffect(() => {
    updateChartHeight(chartRef.current.getBoundingClientRect().height);
    console.log(chartRef.current.getBoundingClientRect().height);
    observer.observe(chartRef.current);

    //observer -listener clean up
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-w-85.75 w-full max-w-135  h-fit  flex flex-col items-center justify-start bg-white rounded-[20px] md:p-10 px-4 py-6 gap-14">
      <h1 className="text-preset-2 lg:text-preset-3 text-(--brown950) self-start">
        Spending - Last 7 Days
      </h1>
      <section
        ref={chartRef}
        className="bars flex lg:gap-6 md:gap-6 gap-2 min-h-43.5 h-full max-h-44.5"
      >
        {children}
      </section>

      <section className="flex items-center w-full justify-between border-t border-t-(--red100) pt-8">
        <section>
          <p className="text-preset-4 text-(--brown400)">Total this month</p>
          <p className="md:text-preset-1 text-preset-2">$478.33</p>
        </section>
        <section>
          <p className="text-right text-preset-4-bold">+2.4%</p>
          <p className="md:text-preset-4 text-preset-5 text-(--brown400)">
            from last month
          </p>
        </section>
      </section>
    </div>
  );
}
