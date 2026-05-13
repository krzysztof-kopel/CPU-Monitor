# CPU Monitor

A real-time CPU usage monitoring application with a gRPC backend and React frontend. Displays per-core CPU usage with customizable warning thresholds.

![CPU Monitor Screenshot](app.png)

## Features

- **Real-time CPU Monitoring**: Displays individual CPU core usage percentages updated at configurable intervals
- **Warning Threshold**: Set custom CPU usage warning level (%) to highlight cores under high load
- **Adjustable Frequency**: Configure how often CPU metrics are sampled (Hz)
- **Responsive UI**: Built with React and TypeScript, running on Vite
- **gRPC API**: Efficient backend server using gRPC for streaming CPU data
- **Cross-platform**: Runs on Windows, macOS, and Linux

## Architecture

- **Backend**: Python gRPC server (`server.py`) using `psutil` for CPU metrics
- **Frontend**: React + TypeScript application with gRPC-Web transport
- **Communication**: gRPC over HTTP/2 with gRPC-Web proxy support
- **Protocol Buffers**: `.proto` files define data structures and service APIs

## Prerequisites

- Python 3.12+
- Node.js 18+ and npm
- (Windows) [gRPC-Web proxy](https://github.com/improbable-eng/grpc-web/releases) - download `grpcwebproxy-v0.15.0-win64.exe` (or latest version)

## Installation

### Backend Setup

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/cpu-monitor.git
   cd cpu-monitor
   ```

2. Create a Python virtual environment and install dependencies:
   ```bash
   python -m venv .venv
   .venv\Scripts\activate  # On macOS/Linux: source .venv/bin/activate
   pip install -e .
   ```

### Frontend Setup

1. Navigate to the client directory:
   ```bash
   cd client
   ```

2. Install Node dependencies:
   ```bash
   npm install
   ```

## Running the Application

### 1. Start the Backend Server

In the root directory (with `.venv` activated):
```bash
python server.py
```

The server will listen on `[::]:10001` (gRPC port).

### 2. Start the gRPC-Web Proxy (Windows)

Download the latest [gRPC-Web proxy release](https://github.com/improbable-eng/grpc-web/releases) (e.g., `grpcwebproxy-v0.15.0-win64.exe`).

Place the executable in the project root directory, then run:
```bash
grpcwebproxy-v0.15.0-win64.exe -backend_addr=localhost:10001 -run_tls_server=false
```

The proxy will listen on `localhost:8080`.

### 3. Start the Frontend Development Server

In the `client` directory:
```bash
npm run dev
```

Open your browser to `http://localhost:5173` (or the URL shown in terminal).

## Configuration

### Warning Level

In the UI, set the **Warning level (%)** to trigger red highlighting when any CPU core exceeds this threshold. Default is 50%.

### Frequency

Set the **Frequency (Hz)** to control how often CPU metrics are sampled. Default is 1 Hz (1 sample per second).

**Note**: Frequency is capped at 1 Hz to ensure stable, consistent measurements over 1-second intervals.

## Building for Production

### Frontend

Build the optimized React app:
```bash
cd client
npm run build
```

The output will be in `client/dist/`.

### Deployment

1. Deploy the `dist/` folder to a web server or CDN
2. Update the `baseUrl` in `client/src/App.tsx` to point to your backend server's gRPC proxy URL
3. Run the Python backend on your server

## Project Structure

```
cpu-monitor/
├── server.py              # gRPC backend server
├── monitor.proto          # Protocol Buffer definitions
├── pyproject.toml         # Python project configuration
├── README.md              # This file
├── LICENSE                # MIT License
├── client/                # React frontend
│   ├── src/
│   │   ├── App.tsx        # Main React component
│   │   ├── main.tsx       # Entry point
│   │   └── gen/           # Generated Protocol Buffer types
│   ├── package.json       # Node dependencies
│   ├── vite.config.ts     # Vite configuration
│   └── tsconfig.json      # TypeScript configuration
└── gen/                   # Generated Python Protocol Buffer files
```

## Protobuf Code Generation

### Python Backend

Generate Python files from `.proto`:
```bash
python -m grpc_tools.protoc -I. --python_out=. --grpc_python_out=. monitor.proto
```

### TypeScript Frontend

Generate TypeScript files from `.proto` (configured in `client/package.json`):
```bash
npm run generate:proto
```

## Troubleshooting

### Connection Issues
- Ensure the gRPC backend server is running (`server.py`)
- On Windows, verify the gRPC-Web proxy is running and accessible at `http://localhost:8080`
- Check browser console for connection errors

### CPU1 Red Despite Low Usage
- This was caused by high-frequency sampling capturing CPU spikes. The current implementation uses fixed 1-second intervals to provide stable averages
- Adjust the **Warning level** threshold to be more conservative
- Ensure only one server instance is running

### Build Errors
- Backend: Ensure Python 3.12+ and required dependencies (`psutil`, `grpcio`, `protobuf`)
- Frontend: Run `npm install` to ensure all Node dependencies are installed

## Development

### Linting

Frontend:
```bash
cd client
npm run lint
```

### Regenerate Protocol Buffers

After modifying `monitor.proto`, regenerate both backends:

**Python**:
```bash
python -m grpc_tools.protoc -I. --python_out=. --grpc_python_out=. monitor.proto
```

**TypeScript**:
```bash
cd client
npm run generate:proto
```

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Support

For issues or questions, please open an issue on GitHub.

