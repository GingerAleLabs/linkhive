import logo from "../logo.svg"

function Header() {
  return (
    <>
        <nav className="bg-neutralDark shadow-md px-4 py-3 flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center">
                <img
                src={logo}
                alt="LinkHive"
                className="h-16 md:h-20 w-auto"
                />
            </div>

            {/* Search bar */}
            <div className="flex-1 max-w-44 mx-4">
                <input
                type="text"
                placeholder="Search links..."
                className="w-full"
                />
            </div>
        </nav>
    </>
  )
}

export default Header

