export type TableData = {
  id: number;
  chairs: {
    top?: number;
    bottom?: number;
    left?: number;
    right?: number;
  };
};


export const tables: TableData[] = [
  { id: 1, chairs: { top: 1, bottom: 1, left: 1, right: 1 } },
  { id: 2, chairs: { top: 1, bottom: 1, left: 1, right: 1 } },
  { id: 3, chairs: { top: 2, bottom: 2, left: 1, right: 1 } },
  { id: 4, chairs: { top: 1, bottom: 1, left: 1, right: 1 } },
  { id: 5, chairs: { top: 3, bottom: 3, left: 1, right: 1 } },
  { id: 6, chairs: { top: 1, bottom: 1, left: 1, right: 1 } },
  { id: 7, chairs: { top: 1, bottom: 1, left: 1, right: 1 } },
  { id: 8, chairs: { top: 2, bottom: 2, left: 1, right: 1 } },
  { id: 9, chairs: { top: 1, bottom: 1, left: 1, right: 1 } },
  { id: 10, chairs: { top: 3, bottom: 3, left: 1, right: 1 } },
  { id: 11, chairs: { top: 1, bottom: 1, left: 1, right: 1 } },
  { id: 12, chairs: { top: 1, bottom: 1, left: 1, right: 1 } },
  { id: 13, chairs: { top: 2, bottom: 2, left: 1, right: 1 } },
  { id: 14, chairs: { top: 1, bottom: 1, left: 1, right: 1 } },
  { id: 15, chairs: { top: 3, bottom: 3, left: 1, right: 1 } },
];