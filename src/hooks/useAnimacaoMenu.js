import { useEffect } from "react";
import gsap from "gsap";

export default function useAnimacaoMenu(ativo, ref, seletor, direcao) {
    useEffect(() => {
        if (!ativo || !ref.current) return;

        const animacao = gsap.from(
            ref.current.querySelectorAll(seletor),
            {
                stagger: {
                    each: 0.04,
                    from: direcao
                },
                duration: 0.5,
                opacity: 0,
                x: -20,
                ease: "power3.out"
            }
        );

        return () => animacao.revert();
    }, [ativo, ref, seletor, direcao]);
}