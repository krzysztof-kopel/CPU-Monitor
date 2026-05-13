import { useEffect, useState } from 'react';
import './App.css';
import { ReporterClient } from "./gen/monitor.client";
import { GrpcWebFetchTransport } from "@protobuf-ts/grpcweb-transport";
import { UsageReport } from "./gen/monitor";
import { RpcError } from "@protobuf-ts/runtime-rpc";

const transport = new GrpcWebFetchTransport({
    baseUrl: "http://localhost:8080"
});
const client = new ReporterClient(transport);

function App() {
    const [report, setReport] = useState<UsageReport | null>(null);
    const [messPerSecond, setMessPerSecond] = useState<number>(1);
    const [warningLevel, setWarningLevel] = useState<number>(50);

    useEffect(() => {
        let abortController = new AbortController();
        let retryTimeout: NodeJS.Timeout;

        const startStreaming = async () => {
            try {
                console.log("Starting gRPC stream...");
                const stream = client.reportUsage({}, { abort: abortController.signal });
                
                for await (const message of stream.responses) {
                    if (message.warnings && message.warnings.length > 0) {
                        message.warnings.forEach(warning => console.warn("Warning:", warning));
                    }
                    setReport(message);
                }
            } catch (err: any) {
                if (err instanceof RpcError && err.code === "CANCELLED") return;
                if (err.name === 'AbortError' || err.message?.includes('aborted')) return;
                
                console.error("Stream Error (retrying in 2s): ", err);
                
                retryTimeout = setTimeout(() => {
                    abortController = new AbortController();
                    startStreaming();
                }, 2000);
            }
        };

        startStreaming();

        return () => {
            console.log("Aborting gRPC stream...");
            abortController.abort();
            clearTimeout(retryTimeout);
        };
    }, []);

    const applySettings = async () => {
        try {
            await client.updateSettings({
                messPerSecond: messPerSecond,
                warningLevel: warningLevel
            });
            console.log("Settings updated successfully");
        } catch (err: any) {
            console.error("Error while updating settings: " + err.message);
        }
    };

    return (
        <div id="center">
            <h1>CPU Monitor</h1>

            <div className="settings-container">
                <h2>Transmission settings</h2>
                <div className="settings-form">
                    <div className="form-group">
                        <label>Frequency (Hz)</label>
                        <input 
                            type="number" 
                            value={messPerSecond} 
                            onChange={(e) => setMessPerSecond(Number(e.target.value))} 
                            placeholder="e.g. 1" 
                        />
                    </div>
                    <div className="form-group">
                        <label>Warning level (%)</label>
                        <input 
                            type="number" 
                            value={warningLevel} 
                            onChange={(e) => setWarningLevel(Number(e.target.value))} 
                            placeholder="e.g. 80" 
                        />
                    </div>
                    <button className="btn-apply" onClick={applySettings}>Apply</button>
                </div>
            </div>

            <table className="monitor-table">
                <thead>
                    <tr>
                        <th>Core</th>
                        <th>Usage</th>
                    </tr>
                </thead>
                <tbody>
                    {report?.usageMap && Object.entries(report.usageMap).map(([cpu, value]) => {
                        const hasWarning = report.warnings.some(w => w.includes(cpu));
                        return (
                            <tr key={cpu}>
                                <td>{cpu}</td>
                                <td style={{
                                    color: hasWarning ? 'var(--danger-color, red)' : 'inherit',
                                    fontWeight: hasWarning ? 'bold' : 'normal'
                                }}>
                                    {value.toFixed(2)}%
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
}

export default App;
