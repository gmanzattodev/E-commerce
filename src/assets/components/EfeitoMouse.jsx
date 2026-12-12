import { useEffect, useRef, useState } from "react";

export default function EfeitoMouse() {
    const blockRef = useRef(null);
    const [mouse, setMouse] = useState({ x: 0, y: 0 });

    useEffect(() => {
        function movimento(e) {
            const pai = blockRef.current.parentElement;
            const rect = pai.getBoundingClientRect();

            setMouse({
                x: e.clientX - rect.left - pai.clientLeft,
                y: e.clientY - rect.top - pai.clientTop 
            });
        }

        window.addEventListener("mousemove", movimento);

        return () => {
            window.removeEventListener("mousemove", movimento);
        };
    }, []);

    return (
        <span
            ref={blockRef}
            className="block"
            style={{ top: mouse.y, left: mouse.x }}
        />
    );
}