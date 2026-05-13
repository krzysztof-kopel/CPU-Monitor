from concurrent import futures
import psutil
from time import sleep
import grpc
from google.protobuf.timestamp_pb2 import Timestamp
from google.protobuf import empty_pb2

from gen import monitor_pb2
from gen import monitor_pb2_grpc

class ReporterI(monitor_pb2_grpc.ReporterServicer):
    def __init__(self):
        self.frequency = 1
        self.warning_level = 50
        psutil.cpu_percent(interval=None)

    def ReportUsage(self, request, context):
        while context.is_active():
            # Measure CPU usage over a fixed 1-second interval for stability
            usage_map = psutil.cpu_percent(interval=1, percpu=True)
            usage_map = {f"CPU{i}": perc for i, perc in enumerate(usage_map)}

            warnings = [key for key, value in usage_map.items() if value > self.warning_level]


            now = Timestamp()
            now.GetCurrentTime()

            report = monitor_pb2.UsageReport(
                usageMap=usage_map,
                warnings=warnings,
                time=now
            )

            yield report

            if self.frequency < 1:
                sleep((1 / self.frequency) - 1)


    def UpdateSettings(self, request, context):
        print(f"Updating settings: freq={request.messPerSecond}, warning={request.warningLevel}")
        self.frequency = request.messPerSecond if request.messPerSecond > 0 else 1
        self.warning_level = request.warningLevel
        return empty_pb2.Empty()

def serve():
    server = grpc.server(futures.ThreadPoolExecutor(max_workers=10))
    monitor_pb2_grpc.add_ReporterServicer_to_server(ReporterI(), server)
    server.add_insecure_port("[::]:10001")
    server.start()
    print("Server running on port 10001")
    server.wait_for_termination()

if __name__ == "__main__":
    serve()
