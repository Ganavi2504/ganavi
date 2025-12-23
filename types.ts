
export interface Detection {
  label: string;
  xmin: number; // 0-1000
  ymin: number; // 0-1000
  xmax: number; // 0-1000
  ymax: number; // 0-1000
  shoppingUrl: string;
  id: string;
}

export interface VideoState {
  file: File | null;
  url: string | null;
  isPaused: boolean;
  currentTime: number;
}
