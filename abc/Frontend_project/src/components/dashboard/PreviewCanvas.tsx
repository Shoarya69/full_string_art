import { useMemo, useState, useEffect,useRef } from "react";
import { motion } from "framer-motion";
import { Stage, Layer, Circle, Line } from "react-konva";
import { RgbaColorPicker } from "react-colorful";
interface PreviewCanvasProps {
  exist: boolean;
  // settings: {
  //   brightness: number;
  //   contrast: number;
  //   invert: boolean;
  //   stringDensity: number;
  //   zoom: number;
  // };
  isProcessing: boolean;
  totalPoints?: number;
  radius?: number;
  connections?: [number, number][];
}

export const PreviewCanvas = ({
  exist = false,
  isProcessing,
  totalPoints = 300,
  radius = 350,
  connections = [],
}: PreviewCanvasProps) => {
  const size = 800;
  const center = size / 2;
  const [color, setColor] = useState({ r: 128, g: 0, b: 128, a: 1 });
  const [bgcolor, setBgColor] = useState({ r: 240, g: 240, b: 240, a: 1 });
  const [thickness, setThickness] = useState(2);
  const [currentIndex, setCurrentIndex] = useState(0);
  const retRef = useRef(false);
  const [lines, setLines] = useState<{ from: number; to: number }[]>([]);
  const currentLine = lines[currentIndex];
  const fromIndex: number | undefined = currentLine?.from;
  const toIndex: number | undefined = currentLine?.to;
  const points = useMemo(() => {
    return Array.from({ length: totalPoints }, (_, i) => {
      const angle = (i / totalPoints) * Math.PI * 2;
      return {
        x: center + Math.cos(angle) * radius,
        y: center + Math.sin(angle) * radius,
      };
    });
  }, [totalPoints, radius]);

  useEffect(() => {
    if (!connections.length) return;

    setLines(
      connections.map(([a, b]) => ({
        from: a,
        to: b,
      }))
    );
    setCurrentIndex(0);
  }, [connections]);

  function autoComplete() {
     retRef.current = false; // reset pause
    let i = currentIndex;
    const interval = setInterval(() => {
      if (i >= lines.length) {
        clearInterval(interval);
        return;
      }
      if (retRef.current) { // check pause
        clearInterval(interval);
        return ;
      }
      setCurrentIndex(i);
      i++;
    }, 20);
  }

  function resetToStart() {
    setCurrentIndex(0);
  }

  function showNext() {
    setCurrentIndex((i) => Math.min(i + 1, lines.length));
  }

  function showPrevious() {
    setCurrentIndex((i) => Math.max(i - 1, 0));
  }
  const pause_op = () =>{
       retRef.current = true;
      };
  if (!exist) {
    return <div className="text-center text-gray-400">Nothing to preview</div>;
  }
  if (isProcessing){
    return <div className="text-center text-gray-400">is processing wait</div>
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="glass-card overflow-hidden relative p-4 center-items justify-items-center"
      style={{ backgroundColor: `rgba(${bgcolor.r},${bgcolor.g},${bgcolor.b},${bgcolor.a})`}}
    >
      <Stage
        width={size}
        height={size}
        
      >
        <Layer>
          {points.map((p, i) => (
            <Circle key={i} x={p.x} y={p.y} radius={2} fill="#888" />
          ))}

          {lines.map((l, i) => {
            const from = points[l.from];
            const to = points[l.to];
            if (!from || !to) return null;

            return (
              <Line
                key={i}
                points={[from.x, from.y, to.x, to.y]}
                stroke={`rgba(${color.r},${color.g},${color.b},${color.a})`}
                strokeWidth={i < currentIndex ? thickness : 0}
              />
            );
          })}
        </Layer>
      </Stage>

      <div className="flex gap-2 mt-3 justify-center">
        <button onClick={showPrevious} className="
            flex items-center gap-2
            px-5 py-2.5
            rounded-xl
            bg-gradient-to-r from-purple-500 to-indigo-500
            text-white font-semibold
            shadow-md
            transition-all duration-200 ease-out
            hover:from-purple-600 hover:to-indigo-600
            hover:shadow-lg hover:-translate-y-0.5
            active:scale-95
            focus:outline-none focus:ring-2 focus:ring-purple-400 focus:ring-offset-2
          ">
          ◀ Previous
        </button>
        <button onClick={showNext} className="
            flex items-center gap-2
            px-5 py-2.5
            rounded-xl
            bg-gradient-to-r from-purple-500 to-indigo-500
            text-white font-semibold
            shadow-md
            transition-all duration-200 ease-out
            hover:from-purple-600 hover:to-indigo-600
            hover:shadow-lg hover:-translate-y-0.5
            active:scale-95
            focus:outline-none focus:ring-2 focus:ring-purple-400 focus:ring-offset-2
          ">
          Next ▶
        </button>
        <button onClick={autoComplete} className="
            flex items-center gap-2
            px-5 py-2.5
            rounded-xl
            bg-gradient-to-r from-purple-500 to-indigo-500
            text-white font-semibold
            shadow-md
            transition-all duration-200 ease-out
            hover:from-purple-600 hover:to-indigo-600
            hover:shadow-lg hover:-translate-y-0.5
            active:scale-95
            focus:outline-none focus:ring-2 focus:ring-purple-400 focus:ring-offset-2
          ">
          Auto
        </button>
        <button onClick={pause_op} className="
            flex items-center gap-2
            px-5 py-2.5
            rounded-xl
            bg-gradient-to-r from-purple-500 to-indigo-500
            text-white font-semibold
            shadow-md
            transition-all duration-200 ease-out
            hover:from-purple-600 hover:to-indigo-600
            hover:shadow-lg hover:-translate-y-0.5
            active:scale-95
            focus:outline-none focus:ring-2 focus:ring-purple-400 focus:ring-offset-2
          ">
          PAUSE
        </button>
        <button onClick={resetToStart} className="
            flex items-center gap-2
            px-5 py-2.5
            rounded-xl
            bg-gradient-to-r from-purple-500 to-indigo-500
            text-white font-semibold
            shadow-md
            transition-all duration-200 ease-out
            hover:from-purple-600 hover:to-indigo-600
            hover:shadow-lg hover:-translate-y-0.5
            active:scale-95
            focus:outline-none focus:ring-2 focus:ring-purple-400 focus:ring-offset-2
          ">
          Reset
        </button>
      </div>
      <br />
       <div className="flex flex-col items-center gap-6 p-4">
      
      {/* String Color Card */}
      <div className="bg-white w-72 shadow-lg rounded-xl border border-gray-200 p-4 flex flex-col gap-3">
        <h2 className="text-sm font-semibold text-gray-700">Pick String Color</h2>
        
        <RgbaColorPicker
          color={color}
          onChange={setColor}
          style={{ width: "150px", height: "150px", borderRadius: "12px" }}
        />

        <div className="flex items-center justify-between">
          <span className="text-sm font-mono text-gray-800">
            rgba({color.r}, {color.g}, {color.b}, {color.a.toFixed(2)})
          </span>
          <div
            className="w-6 h-6 rounded border border-gray-300"
            style={{
              backgroundColor: `rgba(${color.r}, ${color.g}, ${color.b}, ${color.a})`,
            }}
          />
        </div>

        <input
          type="range"
          min="0"
          max="10"
          step="0.01"
          value={thickness}
          onChange={(e) => setThickness(Number(e.target.value))}
          className="w-full h-2 bg-gray-200 rounded-lg accent-purple-500"
        />
      </div>

      {/* Index / From-To Card */}
      <div className="bg-white w-72 shadow-lg rounded-xl border border-gray-200 p-3 flex items-center justify-between text-sm text-gray-700">
        <span>Current: {currentIndex || 0}</span>
        <div className="flex gap-2">
          <button className="px-3 py-1 bg-purple-500 text-white rounded-lg shadow hover:bg-purple-600 transition">
            From: {fromIndex || 0}
          </button>
          <button className="px-3 py-1 bg-indigo-500 text-white rounded-lg shadow hover:bg-indigo-600 transition">
            To: {toIndex || 0}
          </button>
        </div>
      </div>

      {/* Background Color Card */}
      <div className="bg-white w-72 shadow-lg rounded-xl border border-gray-200 p-4 flex flex-col gap-3">
        <h2 className="text-sm font-semibold text-gray-700">Pick Background Color</h2>
        
        <RgbaColorPicker
          color={bgcolor}
          onChange={setBgColor}
          style={{ width: "150px", height: "150px", borderRadius: "12px" }}
        />

        <div className="flex items-center justify-between">
          <span className="text-sm font-mono text-gray-800">
            rgba({bgcolor.r}, {bgcolor.g}, {bgcolor.b}, {bgcolor.a.toFixed(2)})
          </span>
          <div
            className="w-6 h-6 rounded border border-gray-300"
            style={{
              backgroundColor: `rgba(${bgcolor.r}, ${bgcolor.g}, ${bgcolor.b}, ${bgcolor.a})`,
            }}
          />
        </div>
      </div>
    </div>
    </motion.div>
  );
};
