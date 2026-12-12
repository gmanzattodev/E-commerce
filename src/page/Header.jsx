import { useEffect, useRef, useState } from "react";
import { Categorias } from "../data/header";
import { MinhaConta } from "../data/header";
import { Outros } from "../data/header";
import "../assets/css/Header.css";
import useAnimacaoMenu from "../hooks/useAnimacaoMenu";
import EfeitoMouse from "../assets/components/EfeitoMouse";

export default function Header({ click, setClick }) {
  
  const [categorias, setCategorias] = useState(false);
  const [mouseMove, setMouseMove] = useState(null);
  const [minhaConta, setMinhaConta] = useState(false);
  const [outros, setOutros] = useState(false);
  const categoriaRef = useRef(null);
  const minhaContaRef = useRef(null);
  const outrosRef = useRef(null);
  const [quantidade, setQuantidade] = useState(8);

  useAnimacaoMenu(categorias, categoriaRef, ".categorias-itens", "start");
  useAnimacaoMenu(minhaConta, minhaContaRef, ".conta-itens", "end");
  useAnimacaoMenu(outros, outrosRef, ".outros-itens", "end");

  useEffect(() => {
    if (categorias === false) {
      setQuantidade(5);
    }
  }, [categorias]);

  const principal = [
    { titulo: "Home", icone: "ri-home-5-line", iconeEscuro: "ri-home-5-fill" },
    {
      titulo: "Ofertas do dia",
      icone: "ri-flashlight-line",
      iconeEscuro: "ri-flashlight-fill",
    },
    {
      titulo: "Mais vendidos",
      icone: "ri-fire-line",
      iconeEscuro: "ri-fire-fill",
    },
    {
      titulo: "Novidades",
      icone: "ri-sparkling-line",
      iconeEscuro: "ri-sparkling-fill",
    },
    {
      titulo: "Cupons de desconto",
      icone: "ri-coupon-3-line",
      iconeEscuro: "ri-coupon-3-fill",
    },
  ];
  return (
    <>
      <header className={click ? "header-bar ativo" : "header-bar"}>
        
        <i
          className={click ? "ri-layout-left-fill" : "ri-layout-left-line"}
          onClick={() => setClick((anterior) => !anterior)}
        ></i>
        <EfeitoMouse />
        <nav className="navbar">
          {principal.map((item, indice) => (
            <div
              className="icon-text"
              key={indice}
              onMouseEnter={() => setMouseMove(item.titulo)}
              onMouseLeave={() => setMouseMove(null)}
            >
              <i
                className={
                  mouseMove === item.titulo ? item.iconeEscuro : item.icone
                }
              ></i>
              <p>{click ? item.titulo : null}</p>
            </div>
          ))}
          <div className="categorias" ref={categoriaRef}>
            <div
              className="categoria-titulo"
              onClick={() => setCategorias((anterior) => !anterior)}
            >
              <i className="ri-layout-grid-line" title="Categoria"></i>
              <p>{click ? "Categoria" : null}</p>
            </div>
            {categorias &&
              Categorias.slice(0, quantidade).map((categoria, indice) => (
                <div
                  className="categorias-itens"
                  key={indice}
                  onMouseEnter={() => setMouseMove(categoria.titulo)}
                  onMouseLeave={() => setMouseMove(null)}
                >
                  <i
                    className={
                      mouseMove === categoria.titulo
                        ? categoria.iconeEscuro
                        : categoria.icone
                    }
                  ></i>
                  <p>{categoria.titulo}</p>
                </div>
              ))}
            {quantidade < Categorias.length && categorias && (
              <div
                className="mostrar"
                onClick={() => setQuantidade((prev) => prev + 5)}
              >
                <i className="ri-arrow-down-s-fill"></i>
                <p>Mostrar mais</p>
              </div>
            )}
            {quantidade >= Categorias.length && categorias && (
              <div className="mostrar" onClick={() => setQuantidade(5)}>
                <i className="ri-arrow-up-s-fill"></i>
                <p>Mostrar menos</p>
              </div>
            )}
          </div>

          <div
            className={quantidade > 13 ? "conta-outros none" : "conta-outros"}
          >
            <div className="minha-conta" ref={minhaContaRef}>
              {minhaConta &&
                MinhaConta.map((conta, indice) => (
                  <div
                    className="conta-itens"
                    key={indice}
                    onMouseEnter={() => setMouseMove(conta.titulo)}
                    onMouseLeave={() => setMouseMove(null)}
                  >
                    <i
                      className={
                        mouseMove === conta.titulo
                          ? conta.iconeEscuro
                          : conta.icone
                      }
                    ></i>
                    <p>{conta.titulo}</p>
                  </div>
                ))}
              <div
                className="conta-titulo"
                onClick={() => setMinhaConta((anterior) => !anterior)}
              >
                <i className="ri-user-line" title="Minha conta"></i>
                <p>{click ? "Minha conta" : null}</p>
              </div>
            </div>
            <div className="outros" ref={outrosRef}>
              {outros &&
                Outros.map((outros, indice) => (
                  <div
                    className="outros-itens"
                    key={indice}
                    onMouseEnter={() => setMouseMove(outros.titulo)}
                    onMouseLeave={() => setMouseMove(null)}
                  >
                    <i
                      className={
                        mouseMove === outros.titulo
                          ? outros.iconeEscuro
                          : outros.icone
                      }
                    ></i>
                    <p>{outros.titulo}</p>
                  </div>
                ))}
              <div
                className="outros-titulo"
                onClick={() => setOutros((anterior) => !anterior)}
              >
                <i className="ri-more-2-line" title="Outros"></i>
                <p>{click ? "Outros" : null}</p>
              </div>
            </div>
          </div>
        </nav>
      </header>
      {categorias && (
        <div className="painel-mobile">
          <div className="painel-indicador"></div>

          <div className="painel-titulo">
            <h3>Categorias</h3>

            <button onClick={() => setCategorias(false)}>✕</button>
          </div>

          <div className="painel-grid">
            {Categorias.slice(0, quantidade).map((item, indice) => (
              <div className="painel-item" key={indice}>
                <i className={item.icone}></i>
                <p>{item.titulo}</p>
              </div>
            ))}
          </div>

          {quantidade < Categorias.length && (
            <button
              className="painel-mostrar"
              onClick={() => setQuantidade((prev) => prev + 6)}
            >
              Mostrar mais
            </button>
          )}
        </div>
      )}
    </>
  );
}
