import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'outline';
    size?: 'sm' | 'md' | 'lg';
    children: React.ReactNode;
}

export const Button = ({
    children,
    variant = 'primary',
    size = 'md',
    className = '',
    ...props
}: ButtonProps) => {
    const baseStyles = 'font-arabic rounded-full transition-all duration-300 font-bold flex items-center justify-center';

    const variants = {
        primary: 'bg-[#16c1f5] text-white hover:bg-[#13a8d6] shadow-lg hover:shadow-cyan-500/30',
        secondary: 'bg-[#2b5464] text-white hover:bg-[#1f3d48]',
        outline: 'border-2 border-[#16c1f5] text-[#16c1f5] hover:bg-[#16c1f5] hover:text-white',
    };

    const sizes = {
        sm: 'px-4 py-2 text-sm',
        md: 'px-6 py-3 text-base',
        lg: 'px-8 py-4 text-lg',
    };

    return (
        <button
            className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
            {...props}
        >
            {children}
        </button>
    );
};
