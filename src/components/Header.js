import logo from "../logo.svg"

function Header() {
  return (
    <>
        <nav className="bg-white shadow-md px-4 py-3 flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center">
                <img
                src={logo}
                alt="LinkHive"
                className="h-16 md:h-20 w-auto"
                />
            </div>

            {/* Search bar */}
            <div className="flex-1 max-w-lg mx-4">
                <input
                type="text"
                placeholder="Search links..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                />
            </div>
        </nav>
    </>
  )
}

export default Header

