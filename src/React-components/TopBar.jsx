import { useState } from "react"
import "../assets/css/Topbar.css";

export default function TopBar({ setSearch, search }) {
    const [mouseMove, setMouseMove] = useState(false)

    return (
        <>
            <aside className="Topbar">
                <div className="icon-not">
                    <div className="carrinho ativo">
                        <i className="ri-shopping-cart-2-line"></i>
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