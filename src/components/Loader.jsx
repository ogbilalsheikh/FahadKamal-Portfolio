function Loader({ top, left, right }) {
  return (
    <div
      className="absolute w-12 h-12 animate-[spin_10s_linear_infinite]"
      style={{
        top,
        left,
        right,
      }}
    >
        <div className="absolute top-1 left-2 w-2 h-2 bg-yellow-400 rounded-full"></div>

        <div className="absolute top-0 left-6 w-3 h-3 bg-yellow-400 rounded-full"></div>
    </div>
  );
}

export default Loader;