import * as jspb from 'google-protobuf'

import * as google_protobuf_empty_pb from 'google-protobuf/google/protobuf/empty_pb'; // proto import: "google/protobuf/empty.proto"
import * as google_protobuf_timestamp_pb from 'google-protobuf/google/protobuf/timestamp_pb'; // proto import: "google/protobuf/timestamp.proto"


export class UsageReport extends jspb.Message {
  getUsagemapMap(): jspb.Map<string, number>;
  clearUsagemapMap(): UsageReport;

  getWarningsList(): Array<string>;
  setWarningsList(value: Array<string>): UsageReport;
  clearWarningsList(): UsageReport;
  addWarnings(value: string, index?: number): UsageReport;

  getTime(): google_protobuf_timestamp_pb.Timestamp | undefined;
  setTime(value?: google_protobuf_timestamp_pb.Timestamp): UsageReport;
  hasTime(): boolean;
  clearTime(): UsageReport;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): UsageReport.AsObject;
  static toObject(includeInstance: boolean, msg: UsageReport): UsageReport.AsObject;
  static serializeBinaryToWriter(message: UsageReport, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): UsageReport;
  static deserializeBinaryFromReader(message: UsageReport, reader: jspb.BinaryReader): UsageReport;
}

export namespace UsageReport {
  export type AsObject = {
    usagemapMap: Array<[string, number]>;
    warningsList: Array<string>;
    time?: google_protobuf_timestamp_pb.Timestamp.AsObject;
  };
}

export class Settings extends jspb.Message {
  getMesspersecond(): number;
  setMesspersecond(value: number): Settings;

  getWarninglevel(): number;
  setWarninglevel(value: number): Settings;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): Settings.AsObject;
  static toObject(includeInstance: boolean, msg: Settings): Settings.AsObject;
  static serializeBinaryToWriter(message: Settings, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): Settings;
  static deserializeBinaryFromReader(message: Settings, reader: jspb.BinaryReader): Settings;
}

export namespace Settings {
  export type AsObject = {
    messpersecond: number;
    warninglevel: number;
  };
}

