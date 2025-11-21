export interface Gadget {
  id: string;
  name: string;
  type: 'low' | 'medium' | 'high';
}

export interface DeviceCounts {
  adultsPhones: number;
  kidsPhones: number;
  tablets: number;
  laptops: number;
  securityCameras: number;
  doorbell: number;
  babyMonitor: number;
  // smartGadgets replaced by custom list
  customGadgets: Gadget[];
  hdStreams: number;
  uhdStreams: number;
  onlineGaming: number;
  gameDownloads: number;
  videoCalls: number;
}

export interface BandwidthUsage {
  down: number;
  up: number;
}

export interface BandwidthConstants {
  [key: string]: BandwidthUsage;
}

export interface ChecklistItem {
  id: string;
  text: string;
  subtext?: string;
}

export interface ChecklistSection {
  title: string;
  items: ChecklistItem[];
}

export type Tab = 'calculator' | 'checklist' | 'countdown';