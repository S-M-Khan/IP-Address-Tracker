export default function IPDetails({details}) {

  if(!details) {
    return null;
  }
  
  return (
    <div className="bg-white fixed z-50 md:top-1/6 lg:top-[26%] left-1/2 -translate-x-1/2 mt-5 rounded-2xl w-[90%] md:w-[60%] lg:w-[70%] mx-auto flex flex-col lg:flex-row lg:justify-between lg:items-center lg:text-left lg:px-7 gap-6 py-6 my-3 text-gray-400">
      <div>
        <p className="uppercase text-xs mb-1">ip address</p>
        <p className="text-gray-950 font-bold">{details.ip}</p>
      </div>
      <div className="lg:border-l lg:border-[text-gray-400] pl-3">
        <p className="uppercase text-xs mb-1">location</p>
        <p className="text-gray-950 font-bold">{`${details.location.city}, ${details.location.region}`}</p>
      </div>
      <div className="lg:border-l lg:border-[text-gray-400] pl-3">
        <p className="uppercase text-xs mb-1">timezone</p>
        <p className="text-gray-950 font-bold">{details.location.timezone}</p>
      </div>
      <div className="lg:border-l lg:border-[text-gray-400] pl-3">
        <p className="uppercase text-xs mb-1">isp</p>
        <p className="text-gray-950 font-bold">{details.isp}</p>
      </div>
    </div>
  );
}
