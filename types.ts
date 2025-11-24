export interface BackendResponse {
  probabilities: number[];
  predictions: number[];
}

export interface PredictionRow {
  index: number;
  probability: number;
  prediction: number;
}