import { useEffect, useRef, useState } from "react";


export const useDisclosure = <T extends HTMLElement = HTMLElement>() => {
	const [isOpen, setIsOpen] = useState<boolean>(false);
	const containerRef = useRef<T>(null);

	useEffect(() => {
			if (!isOpen) return;
	
			const handleOutClick = (event: PointerEvent) => {
				if (
					event.target instanceof Node &&
					!containerRef.current?.contains(event.target)
				) {
					setIsOpen(false);
				}
			};
	
			const handleEscape = (event: KeyboardEvent) => {
				if (event.key === 'Escape') {
					setIsOpen(false);
				}
			};
	
			document.addEventListener('pointerdown', handleOutClick);
			document.addEventListener('keydown', handleEscape);
	
			return () => {
				document.removeEventListener('pointerdown', handleOutClick);
				document.removeEventListener('keydown', handleEscape);
			};
	}, [isOpen]);

	const toggle = () => setIsOpen((prev) => !prev);
	const close = () => setIsOpen(false);

	return { isOpen, toggle, close, containerRef };

}