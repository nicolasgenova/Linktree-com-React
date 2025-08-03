import { useState, type FormEvent, useEffect } from "react";
import { Header } from "../../components/Header/indexHeader";
import { Input } from "../../components/input/input";
import { db } from "../../services/firebaseConnection";
import{
    setDoc,
    doc,
    getDoc
} from 'firebase/firestore';

export function Networks(){
    const [facebookInput, setFacebookInput] = useState("")
    const [instagramInput, setInstagramInput] = useState("")
    const [youtubeInput, setYoutubeInput] = useState("")

    useEffect(() =>{
        function loadLinks(){
            const docRef = doc(db, "social", "link")
            getDoc(docRef)
            .then((snapshot) => {
                if(snapshot.data() !== undefined){
                    setFacebookInput(snapshot.data()?.facebookInput)
                    setInstagramInput(snapshot.data()?.instagramInput)
                    setYoutubeInput(snapshot.data()?.youtubeInput)
                }
            })
        }
        loadLinks()
    }, [])

    function handleSubmit(e: FormEvent){
        e.preventDefault();

        setDoc(doc(db, "social", "link"), {
            facebook: facebookInput,
            instagram: instagramInput,
            youtube: youtubeInput
        })
        .then(() => {
            setFacebookInput("");
            setInstagramInput("");
            setYoutubeInput("");
        })
        .catch((error) => {
            console.log("Erro ao salvar" + error)
        })
    }

    return(
        <div className="flex items-center flex-col min-h-screen pb-7 px-2">
            <Header/>

            <h1 className="text-white text-2xl font-medium mt-8 mb-4">Minhas Redes Socias</h1>

            <form className="flex flex-col max-w-xl w-full" onSubmit={handleSubmit}>
                <label className="text-white font-medium mt-2 mb-2"> Link do Facebook </label>
                <Input
                    type="url"
                    placeholder="Copie e cole o link do seu perfil do Facebook..."
                    value={facebookInput}
                    onChange={(e) => setFacebookInput(e.target.value)}
                />
                <label className="text-white font-medium mt-2 mb-2"> Link do Instagram </label>
                <Input
                    type="url"
                    placeholder="Copie e cole o link do seu perfil do Instagram..."
                    value={instagramInput}
                    onChange={(e) => setInstagramInput(e.target.value)}
                />
                <label className="text-white font-medium mt-2 mb-2"> Link do Youtube </label>
                <Input
                    type="url"
                    placeholder="Copie e cole o link do seu perfil do Youtube..."
                    value={youtubeInput}
                    onChange={(e) => setYoutubeInput(e.target.value)}
                />

                <button
                    type="submit"
                    className="text-white bg-blue-600 h-9 rounded-md font-medium gap-4 flex justify-center items-center cursor-pointer transition-transform hover:scale-105">
                    Salvar
                </button>
            </form>
        </div>
    )
}