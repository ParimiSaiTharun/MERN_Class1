function Hero() {
  return (
    <>
      <div className="flex justify-center items-center p-10 ">
        <div className="flex flex-col w-225 justify-center items-center gap-4">
          <div className="text-green-500 bg-white px-3 py-2 rounded-xl font-bold text-sm">CREATE FOR FAST</div>
          <div className="text-[55px] font-bold text-lg">
            <div className="text-center ">One tool to manage</div>
            <div>contracts and your team</div>
          </div>
          <div className="text-[16px]">
            <div>clause helps legal teams work faster,smarter and more efficiently,delivering the visibility</div>
            <div className="text-center">and data-driven insights to mitigate risk and ensure compilance.</div>
          </div>
          <div className="flex gap-4">
            <button className="bg-green-500 text-white px-4 py-2 border-2 border-green-500 rounded-xl">Start for Free</button>
            <button className="text-green-500 bg-white px-3 py-2 border-2 border-green-500 rounded-xl">Get a Demo</button>
          </div>
        </div>
      </div>
    </>
  );
}
export default Hero;
