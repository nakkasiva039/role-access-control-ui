import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import MainContext from "./components/Main/MainContext";

const App = () => {
  return (
    <div className="h-screen bg-[#f4f6fb]">
      <Navbar />

      <div className="flex h-[calc(100vh-80px)]">
        <Sidebar />

        <main className="flex-1 p-6 overflow-auto">
          <MainContext />
        </main>
      </div>
    </div>
  );
};

export default App;
