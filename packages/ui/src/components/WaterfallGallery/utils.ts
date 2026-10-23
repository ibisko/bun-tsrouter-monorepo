export const numToPx = (val?: number, defaultValue?: string) => {
  if (val || val === 0) {
    return `${val}px`;
  }
  return defaultValue;
};

export const pxToNum = (data: string, defaultValue: number) => {
  const num = parseFloat(data);
  return Number.isNaN(num) ? defaultValue : num;
};

export const getGridColumnCount = (gridTemplateColumns: string) => {
  const matchRepeat = /^repeat\((\d+),/.exec(gridTemplateColumns);
  if (matchRepeat) {
    return +matchRepeat[1];
  }
  const matchMultiple = /^-?\d+(?:\.\d+)?px(?:\s+-?\d+(?:\.\d+)?px)*$/.test(gridTemplateColumns);
  if (matchMultiple) {
    return gridTemplateColumns.split(/\s+/).length;
  }
  return 1;
};

export type WaterfallGalleryPosition = {
  top?: number;
  left?: number;
  width?: number;
  height?: number;
  opacity?: number;
};
