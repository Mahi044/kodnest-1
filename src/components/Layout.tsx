import React from 'react';

type LayoutProps = {
    children: React.ReactNode;
    projectName?: string;
    currentStep?: number;
    totalSteps?: number;
    status?: 'Not Started' | 'In Progress' | 'Shipped';
    headerTitle: string;
    headerSubtitle?: string;
    secondaryPanel?: React.ReactNode;
    proofFooter?: React.ReactNode;
};

export const Layout: React.FC<LayoutProps> = ({
    children,
    projectName = "Untitled Project",
    currentStep = 1,
    totalSteps = 5,
    status = 'Not Started',
    headerTitle,
    headerSubtitle,
    secondaryPanel,
    proofFooter
}) => {
    return (
        <div className="min-h-screen flex flex-col bg-kodnest-bg text-kodnest-text selection:bg-kodnest-accent selection:text-white">
            {/* Top Bar */}
            <header className="h-16 border-b border-gray-200 bg-white sticky top-0 z-50 flex items-center justify-between px-6 md:px-10">
                <div className="font-semibold text-sm tracking-wide">{projectName}</div>
                <div className="text-xs text-gray-500 font-medium">Step {currentStep} / {totalSteps}</div>
                <div className="flex items-center space-x-2">
                    <span className={`h-2 w-2 rounded-full ${status === 'Shipped' ? 'bg-kodnest-success' :
                        status === 'In Progress' ? 'bg-kodnest-warning' : 'bg-gray-300'
                        }`} />
                    <span className="text-xs uppercase tracking-wider font-semibold text-gray-600">{status}</span>
                </div>
            </header>

            {/* Context Header */}
            <div className="py-10 px-6 max-w-[1400px] mx-auto w-full">
                <h1 className="text-4xl md:text-5xl font-serif font-bold text-kodnest-text mb-4 leading-tight">
                    {headerTitle}
                </h1>
                {headerSubtitle && <p className="text-lg text-gray-600 max-w-[720px] font-light">{headerSubtitle}</p>}
            </div>

            {/* Main Content Area */}
            <main className="flex-1 flex flex-col md:flex-row max-w-[1400px] mx-auto w-full px-6 gap-6 md:gap-10 pb-16">
                {/* Primary Workspace (70%) */}
                <section className="w-full md:w-[70%] flex flex-col space-y-8">
                    {children}
                </section>

                {/* Secondary Panel (30%) */}
                <aside className="w-full md:w-[30%]">
                    <div className="sticky top-24 space-y-6">
                        {secondaryPanel}
                    </div>
                </aside>
            </main>

            {/* Proof Footer */}
            <footer className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 z-40 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
                <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
                    <div className="text-sm font-medium text-gray-900">Proof of Work</div>
                    <div className="flex items-center gap-6 text-sm">
                        {proofFooter}
                    </div>
                </div>
            </footer>
        </div>
    );
};
