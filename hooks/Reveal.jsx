import { useEffect , useRef } from 'react';

export default function useReveal(){
    const ref = useRef(null)
    useEffect(() => {
        const el = ref.current

        if(!el) return;
        const observer = new IntersectionObserver((entries) => {
            const entry = entries[0];
            
            if (entry.isIntersecting){
                el.classList.add("animate-fadeInUp")

                observer.unobserve(el);
            }
        },
        {
            threshold: 0.2,
        }
        );
        observer.observe(el);

        return () => {
            observer.disconnect();
        };
    }, [])
    return ref;
}