import trollFace from "../assets/troll.png"

export function Header(){
    return (
        <header className="bg-[linear-gradient(90deg,#672280_1.18%,#A626D3_100%)] flex items-center gap-3 py-6 px-8">
            <img className="w-12 h-12" src={trollFace} alt="Troll face icon" />
            <h3 className="text-[20.75px] font-bold text-white">Meme Generator</h3>
        </header>
    )
}