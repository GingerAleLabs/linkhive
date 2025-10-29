import logo from "../logo_name.svg"

function Header() {
  return (
    <>
        <nav className="bg-translucent shadow-lg px-4 py-3 flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center">
                <img
                src={logo}
                alt="LinkHive"
                className="h-16 md:h-20 w-auto"
                />
            </div>
        </nav>
    </>
  )
}

export default Header

