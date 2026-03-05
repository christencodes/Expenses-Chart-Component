import Logo from "/src/logo.svg";

export default function Balance() {
  return (
    <div className="min-w-85.75 w-full max-w-135  px-8 py-6 bg-(--red500) flex items-center justify-between rounded-[20px]">
      <div className="flex flex-col gap-2">
        <p className="text-preset-4 text-white">My Balance</p>
        <p className="text-preset-2 text-white">$921.48</p>
      </div>
      <div>
        <img src={Logo} alt="" />
      </div>
    </div>
  );
}
