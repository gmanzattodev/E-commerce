import { useState } from "react"
import "../assets/css/Topbar.css";
import EfeitoMouse from "../assets/components/EfeitoMouse";

export default function TopBar({ setSearch, search, click, setAbrirCarrinho, abrirCarrinho }) {
    const [mouseMove, setMouseMove] = useState(false)

    return (
        <>
            <aside className={click ? "Topbar ativo" : "Topbar"}>
                <EfeitoMouse />
                <div className="icon-not">
                    <div className="carrinho ativo">
                        <i onClick={() => setAbrirCarrinho(prev => !prev)} className={abrirCarrinho ? "ri-shopping-cart-2-line ativo" : "ri-shopping-cart-2-line"}></i>
                        <span className="compras"></span>
                    </div>
                    <i className={mouseMove ? "ri-heart-fill" :"ri-heart-line"} onMouseEnter={() => setMouseMove(true)} onMouseLeave={() => setMouseMove(false)}></i>
                    <i className="ri-notification-3-line"></i>
                </div>
                <hr />
                <div className="input-box">
                    <i className="ri-search-line"></i>
                    <input type="text" placeholder="Buscar produtos, marcas e categorias..." onChange={(e) => setSearch(e.target.value)} value={search} />
                </div>
            </aside>
        
        </>
    )
}