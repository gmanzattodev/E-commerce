import EstoqueProdutos from "../React-components/EstoqueProdutos";
import EfeitoMouse from "../assets/components/EfeitoMouse";
import "../assets/css/Hero.css";
import Tecnologias from "../assets/images/categoria/tecnologia.webp";
import Roupas from "../assets/images/categoria/roupas.webp";
import Esportes from "../assets/images/categoria/esportes.webp";
import Informatica from "../assets/images/categoria/informatica.webp";
import Games from "../assets/images/categoria/games.webp";
import Moveis from "../assets/images/categoria/moveis.webp";
import Casas from "../assets/images/categoria/casas-e-apartamentos.webp";
import Beleza from "../assets/images/categoria/beleza.webp";
export default function Hero({ click }) {
  const categorias = [
    {
      id: 1,
      titulo: "Tecnologia",
      img: Tecnologias,
    },
    {
      id: 2,
      titulo: "Roupas",
      img: Roupas,
    },
    {
      id: 3,
      titulo: "Esportes",
      img: Esportes,
    },
    {
      id: 4,
      titulo: "Informática",
      img: Informatica,
    },
    {
      id: 5,
      titulo: "Games",
      img: Games,
    },
    {
      id: 6,
      titulo: "Móveis",
      img: Moveis,
    },
    {
      id: 7,
      titulo: "Apartamentos",
      img: Casas,
    },
    {
      id: 8,
      titulo: "Beleza",
      img: Beleza,
    },
  ];
  return (
    <>
      <section className={click ? "Hero ativo" : "Hero"}>
        <EfeitoMouse />
        <div className="ofertas-hero">
          <div className="card-ofertas"></div>
          <div className="cards-ofertas-hero">
            <div className="pro-hero primeiro"></div>
            <div className="pro-hero segundo"></div>
          </div>
        </div>
        <div className="cate-hero">
            {categorias.map((item) => (
                <div className="card-cate" key={item.id}>
                    <img src={item.img} alt={item.titulo} />
                    <h3>{item.titulo}</h3>
                </div>
            ))}
        </div>
        <EstoqueProdutos />
      </section>
    </>
  );
}
