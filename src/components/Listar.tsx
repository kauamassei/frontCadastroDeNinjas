import axios from "axios";
import { useEffect, useState } from "react";

interface Ninjas {
  id: number;
  nome: string;
  email: string;
  idade: number;
  imgUrl: string;
  rank: string;
  missoes: {
    id: number;
    nome: string;
    dificuldade: string;
  }
}

const Listar = () => {
  const [ninja, setNinja] = useState<Ninjas[]>([]);

  useEffect(() => {
    const fetchNinjas = async () => {
      try {
        const response = await axios.get("http://localhost:8080/ninjas/listar");
        setNinja(response.data);
        console.log("A req foi um sucesso!");
      } catch (error) {
        console.log(error);
      }
    };

    fetchNinjas();
  }, []);

  return (
    <>
      <div>
        <h1>------Lista de Ninjas------</h1>

        {ninja.map((n) => (
          <div key={n.id}>
            <h3>Nome do ninja: </h3>
            <>{n.nome}</>
            <h3>Email: </h3>
            <>{n.email}</>
            <h3>Idade: </h3>
            <>{n.idade}</>
            <h3>Rank: </h3>
            <>{n.rank}</>
            <h3>Missão: </h3>
            <>{n.missoes.nome}</>
            <h3>Imagem: </h3>
            <>{n.imgUrl}</>
          </div>
        ))}
      </div>
    </>
  );
};

export default Listar;
