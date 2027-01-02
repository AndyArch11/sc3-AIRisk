import React, { useSyncExternalStore } from "react";

const subscribe = (callback) => {
    window.addEventListener('scroll', callback, { passive: true });
    return () => window.removeEventListener('scroll', callback);
};

const BackToTopButton = ({ onClick, title }) => {
    const show = useSyncExternalStore(subscribe, () => window.scrollY > 200, () => false);

    if (!show) return null;
    return (
        <button
            type="button"
            onClick={onClick}
            className="air-back-to-top-button air-back-to-top-floating"
            title={title}
            aria-label="Back to top"
        >
            ↑
        </button>
    );
};

export default BackToTopButton;
