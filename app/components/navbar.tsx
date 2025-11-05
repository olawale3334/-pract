
const Navbar = () => {
  return (
    <div>
        <nav>
            <header className="flex justify-between items-center m-3">
                <div>
                    <span className="text-blue-500 font-bold text-3xl">Finpay</span>
                </div>
                <div className="flex judtify-center gap-10 text-gray-600 text-sm font-medium">
                    <p>Prouduct</p>
                    <p>Customers</p>
                    <p>Pricing</p>
                    <p>learn</p>
                </div>
                <div className=" flex justify-center gap-5">
                    <button className=" bg-white text-xs  border border-gray-500 px-7 py-2 rounded-4xl ">
                        login
                    </button>
                    <button className=" bg-blue-400 text-xs text-white px-7 py-2 rounded-4xl ">
                        Sign up
                    </button>
                </div>
            </header>
        </nav>
    </div>
  )
}

export default Navbar