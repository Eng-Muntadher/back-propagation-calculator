export type NN2Weights = {
  w1: number;
  w2: number;
  b: number;
};

export type NN2Gradients = {
  dw1: number;
  dw2: number;
  db: number;
};

export type NN2ForwardResult = {
  z: number;
  yHat: number;
};

export type NN2BackpropResult = NN2ForwardResult & {
  target: number;
  l: number;
  grads: NN2Gradients;
};

// Sigmoid activation: converts any real number to (0, 1).
export function sigmoid(x: number): number {
  return 1 / (1 + Math.exp(-x));
}

// Forward pass for a single neuron with 2 inputs:
//   z = w1*x1 + w2*x2 + b
//   y_hat = sigmoid(z)
export function forward(x1: number, x2: number, weights: NN2Weights): NN2ForwardResult {
  const z = weights.w1 * x1 + weights.w2 * x2 + weights.b;
  const yHat = sigmoid(z);
  return { z, yHat };
}

// Mean squared error for a single prediction:
//   loss = (y_hat - target)^2
export function loss(yHat: number, target: number): number {
  const diff = yHat - target;
  return diff * diff;
}

// Backpropagation using the chain rule to compute gradients:
//   dL/dw1, dL/dw2, dL/db
export function backprop(
  x1: number,
  x2: number,
  weights: NN2Weights,
  target: number
): NN2BackpropResult {
  const { z, yHat } = forward(x1, x2, weights);
  const l = loss(yHat, target);

  // L = (yHat - target)^2
  // dL/dyHat = 2*(yHat - target)
  const dL_dyHat = 2 * (yHat - target);

  // yHat = sigmoid(z) => dyHat/dz = yHat*(1 - yHat)
  const dyHat_dz = yHat * (1 - yHat);

  // dL/dz = dL/dyHat * dyHat/dz
  const dL_dz = dL_dyHat * dyHat_dz;

  const grads: NN2Gradients = {
    dw1: dL_dz * x1,
    dw2: dL_dz * x2,
    db: dL_dz,
  };

  return { z, yHat, target, l, grads };
}

// Gradient descent update:
//   w := w - lr * dw
export function updateWeights(
  weights: NN2Weights,
  grads: NN2Gradients,
  learningRate: number
): NN2Weights {
  return {
    w1: weights.w1 - learningRate * grads.dw1,
    w2: weights.w2 - learningRate * grads.dw2,
    b: weights.b - learningRate * grads.db,
  };
}

