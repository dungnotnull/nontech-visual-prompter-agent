import Replicate from 'replicate';
import { ensureEnv } from './env';

let _client: Replicate | null = null;

function getClient(): Replicate {
  if (!_client) {
    ensureEnv();
    _client = new Replicate({ auth: process.env.REPLICATE_API_TOKEN! });
  }
  return _client;
}

export async function createReplicatePrediction(
  model: string,
  input: Record<string, unknown>,
): Promise<string> {
  const client = getClient();
  const prediction = await client.predictions.create({ model, input });
  return prediction.id;
}

export async function pollPrediction(
  predictionId: string,
  maxRetries = 60,
  intervalMs = 2000,
): Promise<string> {
  const client = getClient();
  for (let i = 0; i < maxRetries; i++) {
    const prediction = await client.predictions.get(predictionId);

    if (prediction.status === 'succeeded') {
      const output = prediction.output;
      if (Array.isArray(output) && output.length > 0) {
        return output[0] as string;
      }
      return output as unknown as string;
    }

    if (prediction.status === 'failed' || prediction.status === 'canceled') {
      throw new Error(`Prediction ${predictionId} failed: ${prediction.status}`);
    }

    await new Promise((resolve) => setTimeout(resolve, intervalMs));
  }

  throw new Error(`Prediction ${predictionId} timed out`);
}

export async function generateFlux(
  prompt: string,
  width: number = 1024,
  height: number = 1024,
): Promise<string> {
  const client = getClient();
  const output = await client.run('black-forest-labs/flux-1.1-pro', {
    input: { prompt, width, height, output_format: 'webp' },
  });
  return output as unknown as string;
}

export async function generateFluxAsync(
  prompt: string,
  width: number = 1024,
  height: number = 1024,
): Promise<string> {
  const predictionId = await createReplicatePrediction('black-forest-labs/flux-1.1-pro', {
    prompt, width, height, output_format: 'webp',
  });
  return pollPrediction(predictionId);
}

export async function generateSDXL(
  positivePrompt: string,
  negativePrompt: string,
  width: number = 1024,
  height: number = 1024,
): Promise<string> {
  const client = getClient();
  const output = await client.run('stability-ai/sdxl', {
    input: {
      prompt: positivePrompt,
      negative_prompt: negativePrompt,
      width, height,
      num_outputs: 1,
      scheduler: 'K_EULER',
      num_inference_steps: 30,
      guidance_scale: 7.5,
      refine: 'expert_ensemble_refiner',
    },
  });
  const results = output as string[];
  return results[0] ?? '';
}

export async function generateSDXLAsync(
  positivePrompt: string,
  negativePrompt: string,
  width: number = 1024,
  height: number = 1024,
): Promise<string> {
  const predictionId = await createReplicatePrediction('stability-ai/sdxl', {
    prompt: positivePrompt,
    negative_prompt: negativePrompt,
    width, height,
    num_outputs: 1,
    scheduler: 'K_EULER',
    num_inference_steps: 30,
    guidance_scale: 7.5,
    refine: 'expert_ensemble_refiner',
  });
  return pollPrediction(predictionId);
}
