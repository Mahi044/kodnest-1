import React from 'react';

type CardProps = {
    children: React.ReactNode;
    className?: string;
    title?: string;
    description?: string;
    footer?: React.ReactNode;
};

export const Card: React.FC<CardProps> = ({ children, className = '', title, description, footer }) => {
    return (
        <div className={`bg-white border border-gray-200 p-6 flex flex-col space-y-4 ${className}`}>
            {(title || description) && (
                <div className="space-y-1">
                    {title && <h3 className="text-lg font-serif font-semibold text-kodnest-text">{title}</h3>}
                    {description && <p className="text-sm text-gray-500">{description}</p>}
                </div>
            )}
            <div className="flex-1">
                {children}
            </div>
            {footer && (
                <div className="pt-4 mt-4 border-t border-gray-100">
                    {footer}
                </div>
            )}
        </div>
    );
};
