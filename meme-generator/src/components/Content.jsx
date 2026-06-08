import React from "react"

export function Content() {

    /*const [starWarsData, setStarWarsData] = React.useState(null)
    const [character, setCharacter] = React.useState(1)

    function increaseCount(){
        setCharacter(prev => prev + 1)
    }*/
    
    /* bu şekilde sonsuz döngüye girer state güncelleniyor sayfa render oluyor tekrar fetch çalışıyor
    bu bir side effect ve useEffect'le çözülür 
    
    fetch("https://swapi.info/api/people")
        .then((res) => res.json())
        .then((data) => setStarWarsData(data))

    */

    /*useEffect içindeki fonksiyon render bittikten sonra çalışır ve her renderda bu fonksiyon da çalışır
    [] = dependecy arrayi callback fonksiyonunun ne zaman çalışacağını belirler içindeki değer değişirse re-run eder
    */
   /* React.useEffect(function(){
        fetch(`https://swapi.info/api/people/${character}`)
        .then((res) => res.json())
        .then((data) => setStarWarsData(data))
    },[character])*/

    
    const [meme,setMeme] = React.useState({
        topText : "One does not simply",
        bottomText : "walk into mordor",
        img : "http://i.imgflip.com/1bij.jpg"
    })

    const [allMemes,setAllMemes] = React.useState([])

    function handleChange(event){
        const {value,name} = event.target
        setMeme(prevMeme => ({
            ...prevMeme,
            [name]:value
        }))
    }

    React.useEffect(()=>{
        fetch("https://api.imgflip.com/get_memes")
        .then(res => res.json())
        .then(data => setAllMemes(data.data.memes))
    },[])

    function getMemeImage(){
        const randomNumber = Math.floor(Math.random() * allMemes.length)
        const newMemeUrl = allMemes[randomNumber].url
        setMeme(prevMeme => ({
            ...prevMeme,
            img:newMemeUrl
        }))
        
    }

    return (

        <main className="max-w-7xl w-full mt-16 pb-4">
            <div>
                <div className="flex items-center justify-between gap-6">
                <label className="flex flex-col w-1/2 text-[#374151]">Top text
                    <input className="border border-[#D1D5DB] py-2 px-2 rounded-md text-[#6B7280]"
                        type="text"
                        placeholder="One does not simply"
                        name="topText"
                        value={meme.topText}
                        onChange={handleChange}
                    />
                </label>
                <label className="flex flex-col w-1/2 text-[#374151]">Bottom text
                    <input className="border border-[#D1D5DB] py-2 px-2 rounded-md text-[#6B7280]"
                        type="text"
                        placeholder="Walk into Mordor"
                        name="bottomText"
                        value={meme.bottomText}
                        onChange={handleChange}
                    />
                </label>
                </div>
                <button onClick={getMemeImage} className="bg-[linear-gradient(90deg,#672280_1.18%,#A626D3_100%)] text-white font-semibold w-full py-4 px-2 rounded-md mt-8" >Get a new meme image 🖼</button>
            </div>
            <div className="relative mt-8 flex flex-col items-center justify-center ">
                <span className="text-[32px] text-white font-bold absolute top-6 uppercase w-full text-center break-words">{meme.topText}</span>
                <img className="minw-full w-full h-100 rounded-md object-fill" src={meme.img} />
                <span className="text-[32px] text-white font-bold absolute bottom-6 uppercase">{meme.bottomText}</span>
            </div>

           {/*<div>
                <button onClick={increaseCount} className="bg-[linear-gradient(90deg,#672280_1.18%,#A626D3_100%)] text-white font-semibold">Get new character</button>
                <pre>{JSON.stringify(starWarsData,null,2)}</pre>
            </div>*/}
        </main>
    )
}