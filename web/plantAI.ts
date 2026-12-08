
import { pipeline, RawImage } from '@huggingface/transformers';

const model =
  'onnx-community/mobilenet_v2_1.0_224-plant-disease-identification-ONNX';

function loadModel() {
  return pipeline('image-classification', model, {
    device: 'wasm',
    dtype: 'fp32',
  });
}

let classifier: ReturnType<typeof loadModel> | undefined;

export async function analyzePlantLocally(image: string) {
  if (!classifier) {
    classifier = loadModel().catch((error) => {
      classifier = undefined;
      throw error;
    });
  }

  const predict = await classifier;
  const photo = await RawImage.read(image);

  const predictions = await predict(photo, {
    top_k: 3,
  });

  return predictions;
}
