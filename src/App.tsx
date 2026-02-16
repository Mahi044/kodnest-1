import { useState } from 'react';
import { Layout } from './components/Layout';
import { Card } from './components/Card';
import { Button } from './components/Button';
import { Input } from './components/Input';

function App() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const secondaryPanelContent = (
    <Card className="bg-white sticky top-4">
      <div className="space-y-4">
        <div>
          <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wide mb-2">Current Step</h3>
          <p className="text-sm text-gray-600 leading-relaxed">
            Define the core identity of your project. This sets the foundation for all subsequent design decisions.
          </p>
        </div>

        <div className="bg-gray-50 p-4 rounded border border-gray-200 text-xs font-mono text-gray-600 break-all">
          Generate a premium SaaS design system with...
        </div>

        <div className="flex flex-col gap-2">
          <Button onClick={handleCopy} variant="secondary" fullWidth>
            {copied ? 'Copied!' : 'Copy Prompt'}
          </Button>
          <Button fullWidth>
            Build in Lovable
          </Button>
        </div>

        <div className="pt-4 border-t border-gray-100 flex gap-2">
          <button className="flex-1 text-xs text-gray-500 hover:text-gray-900 underline decoration-gray-300 underline-offset-2">It Worked</button>
          <button className="flex-1 text-xs text-red-500 hover:text-red-700 underline decoration-red-200 underline-offset-2">Report Error</button>
        </div>
      </div>
    </Card>
  );

  const proofFooterContent = (
    <>
      {['UI Built', 'Logic Working', 'Test Passed', 'Deployed'].map((item) => (
        <label key={item} className="flex items-center space-x-2 cursor-pointer group">
          <div className="w-4 h-4 border border-gray-300 rounded-sm flex items-center justify-center transition-colors group-hover:border-kodnest-accent">
            <input type="checkbox" className="opacity-0 w-0 h-0 peer" />
            <div className="w-2.5 h-2.5 bg-kodnest-accent opacity-0 peer-checked:opacity-100 transition-opacity" />
          </div>
          <span className="text-gray-600 group-hover:text-gray-900 transition-colors">{item}</span>
        </label>
      ))}
    </>
  );

  return (
    <Layout
      projectName="KodNest Premium Build System"
      currentStep={1}
      totalSteps={5}
      status="In Progress"
      headerTitle="Project Initialization"
      headerSubtitle="Define the core parameters and design philosophy for the new system."
      secondaryPanel={secondaryPanelContent}
      proofFooter={proofFooterContent}
    >
      <Card title="Project Identity" description="Basic information about the new project.">
        <div className="grid gap-6">
          <Input label="Project Name" placeholder="e.g. Nexus Dashboard" />
          <Input label="Tagline" placeholder="e.g. The future of workflow automation" />
          <div className="grid grid-cols-2 gap-4">
            <Input label="Primary Color" placeholder="#8B0000" defaultValue="#8B0000" />
            <Input label="Background Color" placeholder="#F7F6F3" defaultValue="#F7F6F3" />
          </div>
        </div>
        <div className="mt-6 flex justify-end">
          <Button>Save Configuration</Button>
        </div>
      </Card>

      <Card title="Design Philosophy" description="Select the core attributes that define the visual language.">
        <div className="grid grid-cols-2 gap-4">
          {['Calm', 'Intentional', 'Coherent', 'Confident'].map((trait) => (
            <div key={trait} className="flex items-center space-x-2 p-4 border border-gray-100 rounded hover:border-gray-300 transition-colors cursor-pointer bg-gray-50/50">
              <div className="w-2 h-2 rounded-full bg-kodnest-accent" />
              <span className="text-sm font-medium">{trait}</span>
            </div>
          ))}
        </div>
      </Card>
    </Layout>
  );
}

export default App;
