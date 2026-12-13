import { useState } from "react";
import "../css/Carrinho.css";
import EfeitoMouse from "./EfeitoMouse";

export default function CardCarrinho({ abrirCarrinho }){
    const [contagem, setContagem] = useState(1)

    return (
        <>
            {abrirCarrinho && <article className="cardCarrinho">
                <EfeitoMouse />
                <header className="top-carrinho">
                    <div className="titulo">
                        <i className="ri-shopping-bag-line"></i>
                        <p>Meu carrinho</p>
                    </div>
                    <div className="produtos">
                        <span>1</span>
                        <p>produto</p>
                    </div>
                </header>
                <hr />
                <div className="card-produtos">
                    <div className="card">
                        <img src="" alt="" />
                        <div className="info-card">
                            <h4></h4>
                            <p></p>
                            <span></span>
                            <div className="add">
                                <button onClick={() => setContagem(prev => prev - 1)}>-</button>
                                <span>{contagem}</span>
                                <button onClick={() => setContagem(prev => prev + 1)}>+</button>
                            </div>
                        </div>
                        <i className="ri-delete-bin-6-line"></i>
                    </div>
                </div>
                <hr />
                <div className="total">
                    <div className="subtotal">
                        <p>Subtotal</p>
                        <span></span>
                    </div>
                    <button>Finalizar compra <i className="ri-arrow-right-line"></i></button>
                </div>
            </article>}
        
        </>
    )
}