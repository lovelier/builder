import AppBar from "./appbar";
import BottomBar from "./bottombar";

export default function Scaffold() {
  return (
    <>
      <div className="flex flex-row w-full h-full bg-red-300 overflow-hidden">
        <AppBar />
        <div className=""></div>
        <BottomBar />
      </div>
    </>
  );
}
