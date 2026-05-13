# CPU Monitor

A real-time CPU usage monitoring application with a Python backend and React frontend (connected using gRPC-Web). Displays per-core CPU usage with customizable warning thresholds.

![CPU Monitor Screenshot](app.png)

## Quick Start

### Prerequisites
- Python 3.12+ and Node.js 18+
- (Windows) [gRPC-Web proxy](https://github.com/improbable-eng/grpc-web/releases)

### Setup

1. Clone and install dependencies:
   ```bash
   git clone https://github.com/yourusername/cpu-monitor.git
   cd cpu-monitor
   python -m venv .venv
   .venv\Scripts\activate  # source .venv/bin/activate on macOS/Linux
   pip install -e .
   cd client && npm install && cd ..
   ```

2. **Generate Protocol Buffer files** (required):
   ```bash
   # Generate Python files
   python -m grpc_tools.protoc -I. --python_out=. --grpc_python_out=. monitor.proto
   
   # Generate TypeScript files
   cd client && npm run generate:proto && cd ..
   ```

3. Run the application:
   ```bash
   # Terminal 1: Start backend
   python server.py
   
   # Terminal 2 (Windows): Start gRPC proxy
   grpcwebproxy-v0.15.0-win64.exe -backend_addr=localhost:10001 -run_tls_server=false
   
   # Terminal 3: Start frontend
   cd client && npm run dev
   ```

Open your browser to `http://localhost:5173`

## Usage

- **Warning level (%)**: Set threshold for red highlighting cores exceeding this usage
- **Frequency (Hz)**: Control sampling rate (capped at 1 Hz for stable measurements)

## Building for Production

```bash
cd client
npm run build
# Output in client/dist/
```

## Development

### Regenerate Protocol Buffers

After modifying `monitor.proto`:

```bash
# Python
python -m grpc_tools.protoc -I. --python_out=. --grpc_python_out=. monitor.proto

# TypeScript
cd client && npm run generate:proto
```

### Lint
```bash
cd client && npm run lint
```

## License

MIT License - see [LICENSE](LICENSE) for details

