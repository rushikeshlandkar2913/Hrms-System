const Button = ({
    children,
    onClick,
    type = "button",
    className = "",
}) => {
    return (
        <button
            type={type}
            onClick={onClick}
            className={`
        bg-black
        hover:bg-gray-800
        transition
        text-white
        px-5
        py-3
        rounded-xl
        ${className}
      `}
        >
            {children}
        </button>
    );
};

export default Button;