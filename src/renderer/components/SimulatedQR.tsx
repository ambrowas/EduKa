export const SimulatedQR = ({ value, size = 128 }: { value: string; size?: number }) => {
  // This is a visual simulation of a QR code. 
  // In a real app, use a library like `qrcode.react`.
  // The 'value' would be encoded.
  
  return (
    <div 
      className="bg-white p-2 border border-gray-200 inline-block"
      style={{ width: size, height: size }}
      title={`QR Content: ${value}`}
    >
      <div className="w-full h-full grid grid-cols-4 grid-rows-4 gap-0.5">
        {/* Pattern generation based on simple hashing of value for visual variety */}
        {Array.from({ length: 16 }).map((_, i) => {
          const isCorner = i === 0 || i === 3 || i === 12;
          const randomFill = (value.charCodeAt(i % value.length) % 2 === 0);
          return (
            <div 
              key={i} 
              className={`${isCorner || randomFill ? 'bg-black' : 'bg-transparent'}`}
            />
          );
        })}
        {/* Inner Eyes */}
        <div className="absolute w-[20%] h-[20%] top-[15%] left-[15%] border-2 border-black bg-white flex items-center justify-center">
            <div className="w-1/2 h-1/2 bg-black"></div>
        </div>
        <div className="absolute w-[20%] h-[20%] top-[15%] right-[15%] border-2 border-black bg-white flex items-center justify-center">
            <div className="w-1/2 h-1/2 bg-black"></div>
        </div>
        <div className="absolute w-[20%] h-[20%] bottom-[15%] left-[15%] border-2 border-black bg-white flex items-center justify-center">
            <div className="w-1/2 h-1/2 bg-black"></div>
        </div>
      </div>
      <div className="text-[8px] text-center mt-1 text-slate-400 font-mono overflow-hidden whitespace-nowrap">
        {value.substring(0, 12)}...
      </div>
    </div>
  );
};