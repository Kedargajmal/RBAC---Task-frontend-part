import LogoutButton from "./LogoutButton";

const Header = () => {
  return (
    <nav className="sticky top-0 z-50 flex justify-between items-center bg-black px-6 md:px-12 py-5 border-b border-gray-900">
      <h1 className="text-xl font-medium font-poppins text-white tracking-wider">
        Employee Management System
      </h1>

      <div className="flex items-center gap-4">
        <LogoutButton />
      </div>
    </nav>
  );
};

export default Header;