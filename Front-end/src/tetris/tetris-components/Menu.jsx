const Menu = ({ onClick }) => (
  <div className="flex justify-center items-center min-h-[50vh] z-[100]">
    <button 
      className="px-20 py-10 text-4xl rounded-2xl border-none shadow-[0_0_60px_rgba(0,0,0,0.5)] cursor-pointer"
      onClick={onClick}
    >
      Start Game
    </button>
  </div>
);

export default Menu;