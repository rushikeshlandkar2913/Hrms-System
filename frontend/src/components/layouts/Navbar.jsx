const Navbar = () => {
  return (
    <div className="bg-white shadow-md p-5 rounded-xl flex justify-between items-center">

      <input
        type="text"
        placeholder="Search..."
        className="border p-2 rounded-lg w-[300px]"
      />

      <div className="flex items-center gap-4">

        <div className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center">
          R
        </div>

      </div>

    </div>
  );
};

export default Navbar;