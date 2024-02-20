import AppBar from "./appbar";
import BottomBar from "./bottombar";

export default function Scaffold() {
  return (
    <>
      <div className="flex flex-col w-full h-full overflow-hidden">
        <AppBar />
        <div className="flex-1"></div>
        <BottomBar />
      </div>
    </>
  );
}
