interface ServiceDetailsProps {
  serviceId: string;
}

export function ServiceDetails({ serviceId }: ServiceDetailsProps) {
  return (
    <div className="card p-6 space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-white mb-3">About this Service</h2>
        <p className="text-slate-400 leading-relaxed">
          This AI service provides state-of-the-art natural language processing capabilities,
          enabling intelligent text generation, summarization, classification, and more.
          Built on enterprise infrastructure with 99.9% uptime SLA.
        </p>
      </div>

      <div>
        <h2 className="text-lg font-semibold text-white mb-3">Capabilities</h2>
        <ul className="space-y-2">
          {['Text generation & completion', 'Summarization', 'Classification & labeling', 'Q&A over documents', 'Structured data extraction'].map((cap) => (
            <li key={cap} className="flex items-center gap-2 text-slate-300 text-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-400 flex-shrink-0" />
              {cap}
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h2 className="text-lg font-semibold text-white mb-3">API Reference</h2>
        <div className="bg-slate-800 rounded-lg p-4 font-mono text-sm text-slate-300 overflow-x-auto">
          <pre>{`POST /api/v1/execute
Authorization: Bearer <token>
Content-Type: application/json

{
  "service_id": "${serviceId}",
  "input": {
    "prompt": "Your input here",
    "max_tokens": 1024
  }
}`}</pre>
        </div>
      </div>
    </div>
  );
}
