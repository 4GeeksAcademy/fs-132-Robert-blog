import { Await } from "react-router-dom";

const url = 'https://api.jikan.moe/v4';

export const getAllCharacters = async () => {
    try {
        const res = await fetch(`${url}/anime/20/characters`)
        const data = await res.json();
        return data.data;
        console.log(data);
    } catch (error) {
        console.log('error -->', error);
        return [];

    }
};

export const getCharacterById = async (id) => {
    try {
        const res = await fetch(`${url}/characters/${id}`);
        const data = await res.json();
        return data.data;

    } catch (error) {
        console.log('error -->', error)
        return null;

    }
};
export const getAllVillages = () => [
    {
        id: 1,
        name: "Konohagakure (Hidden Leaf)",
        image: "https://naruto.fandom.com/wiki/File:Konoha_Symbol.svg",
        description: "La aldea más poderosa del mundo ninja, fundada por Hashirama y Madara.",
        leader: "Hokage (actualmente Naruto Uzumaki)",
        location: "País del Fuego",
    },
    {
        id: 2,
        name: "Sunagakure (Hidden Sand)",
        image: "https://naruto.fandom.com/wiki/File:Sunagakure_Symbol.svg",
        description: "Aldea del desierto conocida por sus marionetas y el Kazekage.",
        leader: "Kazekage (Gaara)",
        location: "País del Viento",
    },
    {
    id: 3,
    name: "Kumogakure (Hidden Cloud)",
    image: "https://naruto.fandom.com/wiki/File:Kumogakure_Symbol.svg",
    description: "Aldea conocida por su gran fuerza física y rayo.",
    leader: "Cuarto Raikage (anteriormente) - Darui (actual)",
    location: "País del Rayo",
  },
  {
    id: 4,
    name: "Kirigakure (Hidden Mist)",
    image: "https://naruto.fandom.com/wiki/File:Kirigakure_Symbol.svg",
    description: "Aldea de la niebla, famosa por sus espadas legendarias y el Bloody Mist.",
    leader: "Sexto Mizukage - Chojuro",
    location: "País del Agua",
  },
  {
    id: 5,
    name: "Iwagakure (Hidden Stone)",
    image: "https://naruto.fandom.com/wiki/File:Iwagakure_Symbol.svg",
    description: "Aldea de la tierra, conocida por su dureza y técnicas de lava y explosión.",
    leader: "Tercera Tsuchikage (anterior) - Kurotsuchi (actual)",
    location: "País de la Tierra",
  },
  {
    id: 6,
    name: "Amegakure (Hidden Rain)",
    image: "https://naruto.fandom.com/wiki/File:Amegakure_Symbol.svg",
    description: "Aldea bajo el control de Pain/Nagato durante mucho tiempo.",
    leader: "Pain (anteriormente)",
    location: "País de la Lluvia",
  }
];
export const getAllTeams = () => [
    {
        id: 1,
        name: "Team 7 (Kakashi)",
        image: "https://wallpapers.com/images/hd/naruto-team-7-di20h3zeym15y1nd.jpg",
        description: "El equipo más famoso de Konoha.",
        members: ["Naruto Uzumaki", "Sasuke Uchiha", "Sakura Haruno", "Kakashi Hatake"],
        sensei: "Kakashi Hatake"
    },
    {
        id: 2,
        name: "Akatsuki",
        image: "https://external-preview.redd.it/i-made-an-akatsuki-wallpaper-v0-lnFZvCzI8iuKNIjaoJqLkVpaqIz8--mFLM0Ri1hNlaA.jpg?auto=webp&s=fcf0780213e68058a32c57503c056e907be070d2",
        description: "Organización criminal de S-rank formada por ninjas desertores.",
        members: ["Pain", "Konan", "Itachi", "Kisame", "Deidara", "Sasori", "Hidan", "Kakuzu", "Tobi"],
        sensei: "Nagato / Pain"
    },
    {
    id: 2,
    name: "Team 10 (Asuma)",
    image: "https://i.imgur.com/InoShikaCho.jpg",
    description: "El trío Ino-Shika-Cho, famosos por su trabajo en equipo.",
    members: ["Shikamaru Nara", "Ino Yamanaka", "Choji Akimichi", "Asuma Sarutobi"],
    sensei: "Asuma Sarutobi",
    village: "Konohagakure"
  },
  {
    id: 3,
    name: "Team Guy",
    image: "https://i.imgur.com/TeamGuy.jpg",
    description: "Equipo especializado en Taijutsu y esfuerzo extremo.",
    members: ["Rock Lee", "Neji Hyuga", "Tenten", "Might Guy"],
    sensei: "Might Guy",
    village: "Konohagakure"
  }
];


export const getAllClans = () => [
    {
        id: 1,
        name: "Uchiha Clan",
        image: "https://naruto.fandom.com/wiki/File:Uchiha_Symbol.svg",
        description: "Clan famoso por su Sharingan y su trágica historia.",
        kekkeiGenkai: "Sharingan / Mangekyō Sharingan",
        village: "Konohagakure"
    },
    {
        id: 2,
        name: "Hyūga Clan",
        image: "https://naruto.fandom.com/wiki/File:Hyuga_Symbol.svg",
        description: "Clan con el Byakugan y el Gentle Fist.",
        kekkeiGenkai: "Byakugan",
        village: "Konohagakure"
    }
];
export const getAllBijus = () => [
    {
        id: 1,
        name: "Shukaku (1-Tail)",
        image: "https://naruto.fandom.com/wiki/File:Shukaku.png",
        description: "Bijū de arena, sellado originalmente en Gaara.",
        tails: 1,
        jinchuriki: "Gaara"
    },
    {
    id: 2,
    name: "Matatabi (2-Tails)",
    image: "https://naruto.fandom.com/wiki/File:Matatabi.png",
    description: "Bijū de fuego con forma de gato negro.",
    tails: 2,
    jinchuriki: "Yugito Nii",
  },
  {
    id: 3,
    name: "Isobu (3-Tails)",
    image: "https://naruto.fandom.com/wiki/File:Isobu.png",
    description: "Bijū con forma de tortuga con caparazón.",
    tails: 3,
    jinchuriki: "Yagura Karatachi",
  },
  {
    id: 4,
    name: "Son Goku (4-Tails)",
    image: "https://naruto.fandom.com/wiki/File:Son_Goku.png",
    description: "Bijū de lava con forma de mono.",
    tails: 4,
    jinchuriki: "Roshi",
  },
  {
    id: 5,
    name: "Kokuo (5-Tails)",
    image: "https://naruto.fandom.com/wiki/File:Kokuo.png",
    description: "Bijū con forma de caballo/delfín blanco.",
    tails: 5,
    jinchuriki: "Han",
  },
  {
    id: 6,
    name: "Saiken (6-Tails)",
    image: "https://naruto.fandom.com/wiki/File:Saiken.png",
    description: "Bijū de baba con forma de babosa.",
    tails: 6,
    jinchuriki: "Utakata",
  },
  {
    id: 7,
    name: "Chomei (7-Tails)",
    image: "https://naruto.fandom.com/wiki/File:Chomei.png",
    description: "Bijū con forma de escarabajo rinoceronte.",
    tails: 7,
    jinchuriki: "Fuu",
  },
  {
    id: 8,
    name: "Gyuki (8-Tails)",
    image: "https://naruto.fandom.com/wiki/File:Gyuki.png",
    description: "Bijū con forma de pulpo/toro. Muy inteligente.",
    tails: 8,
    jinchuriki: "Killer Bee",
  },
    {
        id: 9,
        name: "Kurama (9-Tails)",
        image: "https://naruto.fandom.com/wiki/File:Kurama.png",
        description: "El Kyūbi más poderoso, sellado en Naruto.",
        tails: 9,
        jinchuriki: "Naruto Uzumaki"
    }
];

export const NarutoAPI = {
    getAllCharacters,
    getCharacterById,
    getAllVillages,
    getAllTeams,
    getAllClans,
    getAllBijus,
};

export default NarutoAPI;