import { useState } from "react"

export default function ProfileCard() {
    const [following, setFollowing] = useState(false)

    return (
        <div className="bg-gray-300 rounded-2xl shadow p-10 w-90 text-center" >

            {/* Avatar */}

            <div className="w-20 h-20 rounded-full bg-blue-200 flex items-center justify-center font-bold mx-auto mb-4 text-2xl text-blue-700">
                DK
            </div>

            {/* name & title */}

            <h2 className="font-bold mb-2"> Daniel Kamande</h2>
            <p className="mb-2 text-gray-700"> CS Student - Maasai Mara University </p>
            <p className="mb-2 text-gray-700">Intern - Cape Media</p>

            {/* Bio */}

            <p className="text-sm mb-4 text-gray-600"> 
                Passionate about building clean UIs using react and Tailwind.
            </p>

            {/* skill tags */}
            <div className="flex justify-center gap-5 mb-5">
                <span className="bg-purple-100 text-purple-700 px-3 py-2 rounded-full">React</span>
                <span className="bg-green-100 text-green-700 px-3 py-2 rounded-full">Tailwind</span>
                <span className="bg-yellow-100 text-yellow-700 px-3 py-2 rounded-full">Git</span>
            </div>

            {/* follow Button */}
            <button
                onClick={() => setFollowing(!following)}
                className={`w-full py-2 rounded-2xl text-sm font-semibold transition-colors ${
                following
                ? "bg-gray-200 text-gray-700 border border-gray-300"
                : "bg-black text-white"
                }`}
                >
                    {following ? "Following" : "Follow"}
            </button>



        </div>
    )
}
