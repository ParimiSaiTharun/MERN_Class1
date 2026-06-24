import {CloudCog} from "lucide-react";
function Navbar()
{
    return (
    <>
    <div className="flex justify-between p-1 bg-gray-200 ">
        <div className="flex items-center gap-10">
            <div className="flex items-center gap-3">
                <CloudCog />
                <div className="font-bold text-lg">Clause</div>
            </div>

            <div className="flex items-center gap-3">
                <div>Solutions</div>
                <div>Customers</div>
                <div>Pricing</div>
            </div>
        </div>
        <div className="flex justify-between gap-4">
            <button className="text-green-500 bg-white px-3 py-2 rounded-xl">Log In</button>
            <button className="bg-green-500 text-green-350 px-3 py-2 rounded-xl">Start Now</button>
        </div>
    </div>
    </>
    );
}
export default Navbar;