import LlamaCloud from "@llamaindex/llama-cloud";
import fs from "fs";
import "dotenv/config";

const client = new LlamaCloud({
  apiKey: process.env.LLAMA_CLOUD_API_KEY,
});

export const transmissionReportSchema = {
  type: "object",
  properties: {
    // Battery fields
    batteryStatusDate: {
      type: "string",
      description: "Date of battery status reading",
    },
    batteryStatus: {
      type: "string",
      description: "Current battery status (e.g. OK, ERI, EOS)",
    },
    batteryVoltage: {
      type: "string",
      description: "Battery voltage measurement (e.g. 2.80V)",
    },
    batteryLongevity: {
      type: "string",
      description: "Estimated remaining battery longevity",
    },
    batteryPercentRemaining: {
      type: "string",
      description: "Battery percentage remaining",
    },
    batteryChargeTime: {
      type: "string",
      description: "Time taken to charge the battery",
    },

    // Programmed parameters
    mode: {
      type: "string",
      description: "Pacing mode programmed on the device (e.g. DDD, VVI)",
    },
    vf: {
      type: "string",
      description: "Ventricular fibrillation detection or therapy setting",
    },
    lowerRate: {
      type: "string",
      description: "Lower rate limit programmed on the device (bpm)",
    },
    upperRate: {
      type: "string",
      description: "Upper rate limit programmed on the device (bpm)",
    },
    vtZone1: {
      type: "string",
      description: "Ventricular tachycardia zone 1 threshold (bpm)",
    },
    vtZone2: {
      type: "string",
      description: "Ventricular tachycardia zone 2 threshold (bpm)",
    },
    atAfSetting: {
      type: "string",
      description: "AT/AF detection or therapy setting",
    },
    pvab: {
      type: "string",
      description: "Post-ventricular atrial blanking period (ms)",
    },
    pvarp: {
      type: "string",
      description: "Post-ventricular atrial refractory period (ms)",
    },

    // Monitored values (lead values)
    raSensing: {
      type: "string",
      description: "Right atrial sensing amplitude (mV)",
    },
    rvSensing: {
      type: "string",
      description: "Right ventricular sensing amplitude (mV)",
    },
    lvSensing: {
      type: "string",
      description: "Left ventricular sensing amplitude (mV)",
    },
    raLeadImpedance: {
      type: "string",
      description: "Right atrial lead impedance (ohms)",
    },
    rvLeadImpedance: {
      type: "string",
      description: "Right ventricular lead impedance (ohms)",
    },
    lvLeadImpedance: {
      type: "string",
      description: "Left ventricular lead impedance (ohms)",
    },
    raAmplitude: {
      type: "string",
      description: "Right atrial pacing amplitude (V)",
    },
    rvAmplitude: {
      type: "string",
      description: "Right ventricular pacing amplitude (V)",
    },
    lvAmplitude: {
      type: "string",
      description: "Left ventricular pacing amplitude (V)",
    },
    raPulseWidth: {
      type: "string",
      description: "Right atrial pacing pulse width (ms)",
    },
    rvPulseWidth: {
      type: "string",
      description: "Right ventricular pacing pulse width (ms)",
    },
    lvPulseWidth: {
      type: "string",
      description: "Left ventricular pacing pulse width (ms)",
    },
    raCaptureThreshold: {
      type: "string",
      description: "Right atrial capture threshold voltage (V)",
    },
    rvCaptureThreshold: {
      type: "string",
      description: "Right ventricular capture threshold voltage (V)",
    },
    lvCaptureThreshold: {
      type: "string",
      description: "Left ventricular capture threshold voltage (V)",
    },
    raCaptureDuration: {
      type: "string",
      description: "Right atrial capture threshold pulse width (ms)",
    },
    rvCaptureDuration: {
      type: "string",
      description: "Right ventricular capture threshold pulse width (ms)",
    },
    lvCaptureDuration: {
      type: "string",
      description: "Left ventricular capture threshold pulse width (ms)",
    },
    raPacePercent: {
      type: "string",
      description: "Percentage of time right atrium is paced (%)",
    },
    rvPacePercent: {
      type: "string",
      description: "Percentage of time right ventricle is paced (%)",
    },
    lvPacePercent: {
      type: "string",
      description: "Percentage of time left ventricle is paced (%)",
    },
    hvImpedance: {
      type: "string",
      description: "High voltage shocking lead impedance (ohms)",
    },
    svcImpedance: {
      type: "string",
      description: "Superior vena cava coil impedance (ohms)",
    },
    percentagePaced: {
      type: "string",
      description: "Overall percentage of beats that are paced (%)",
    },
    afBurden: {
      type: "string",
      description:
        "Atrial fibrillation burden as percentage of monitored time (%)",
    },

    // ILR counters
    initialSymptom: {
      type: "string",
      description: "Initial symptom episode count from ILR",
    },
    finalSymptom: {
      type: "string",
      description: "Final symptom episode count from ILR",
    },
    initialTachy: {
      type: "string",
      description: "Initial tachycardia episode count from ILR",
    },
    finalTachy: {
      type: "string",
      description: "Final tachycardia episode count from ILR",
    },
    initialPause: {
      type: "string",
      description: "Initial pause episode count from ILR",
    },
    finalPause: {
      type: "string",
      description: "Final pause episode count from ILR",
    },
    initialBrady: {
      type: "string",
      description: "Initial bradycardia episode count from ILR",
    },
    finalBrady: {
      type: "string",
      description: "Final bradycardia episode count from ILR",
    },
    initialAT: {
      type: "string",
      description: "Initial atrial tachycardia episode count from ILR",
    },
    finalAT: {
      type: "string",
      description: "Final atrial tachycardia episode count from ILR",
    },
    initialAF: {
      type: "string",
      description: "Initial atrial fibrillation episode count from ILR",
    },
    finalAF: {
      type: "string",
      description: "Final atrial fibrillation episode count from ILR",
    },
    initialTimeATATF: {
      type: "string",
      description: "Initial cumulative time in AT/AF from ILR",
    },
    finalTimeATATF: {
      type: "string",
      description: "Final cumulative time in AT/AF from ILR",
    },
  },
};

export interface ExtractedOCRData {
  // Battery fields
  batteryStatusDate?: string;
  batteryStatus?: string;
  batteryVoltage?: string;
  batteryLongevity?: string;
  batteryPercentRemaining?: string;
  batteryChargeTime?: string;

  // Programmed parameters
  mode?: string;
  vf?: string;
  lowerRate?: string;
  upperRate?: string;
  vtZone1?: string;
  vtZone2?: string;
  atAfSetting?: string;
  pvab?: string;
  pvarp?: string;

  // Monitored values (lead values)
  raSensing?: string;
  rvSensing?: string;
  lvSensing?: string;
  raLeadImpedance?: string;
  rvLeadImpedance?: string;
  lvLeadImpedance?: string;
  raAmplitude?: string;
  rvAmplitude?: string;
  lvAmplitude?: string;
  raPulseWidth?: string;
  rvPulseWidth?: string;
  lvPulseWidth?: string;
  raCaptureThreshold?: string;
  rvCaptureThreshold?: string;
  lvCaptureThreshold?: string;
  raCaptureDuration?: string;
  rvCaptureDuration?: string;
  lvCaptureDuration?: string;
  raPacePercent?: string;
  rvPacePercent?: string;
  lvPacePercent?: string;

  hvImpedance?: string;
  svcImpedance?: string;
  percentagePaced?: string;
  afBurden?: string;

  // ILR counters
  initialSymptom?: string;
  finalSymptom?: string;
  initialTachy?: string;
  finalTachy?: string;
  initialPause?: string;
  finalPause?: string;
  initialBrady?: string;
  finalBrady?: string;
  initialAT?: string;
  finalAT?: string;
  initialAF?: string;
  finalAF?: string;
  initialTimeATATF?: string;
  finalTimeATATF?: string;
}

const extractData = async (fileName: string): Promise<ExtractedOCRData> => {
  // Create extraction agent

  try {
    const fileObj = await client.files.create({
      file: fs.createReadStream(fileName),
      purpose: "extract",
    });
    const fileId = fileObj.id;

    const result = await client.extraction.extract({
      file_id: fileId,
      data_schema: transmissionReportSchema,
      config: {
        extraction_target: "PER_DOC", // PER_DOC, PER_PAGE, PER_TABLE_ROW
        extraction_mode: "BALANCED", // FAST, BALANCED, MULTIMODAL, PREMIUM
        parse_model: null, // Optional: override parse model
        extract_model: null, // Optional: override extract model
        system_prompt:
          "If multiple episodes/recordings are available, focus on the most recent episode/recording",
        page_range: "1-25", // Extract from specific pages
        use_reasoning: false, // Enable reasoning (not available in FAST mode)
        confidence_scores: false, // Enable confidence scores (MULTIMODAL/PREMIUM only)
        chunk_mode: "PAGE", // PAGE, SECTION
        high_resolution_mode: true, // Enable for better OCR
        invalidate_cache: false, // Set to True to bypass cache
      },
    });

    return result.data as ExtractedOCRData;
  } catch (error) {
    console.log(JSON.stringify(error));
    throw error;
  }
};

const start = performance.now();
const result = await extractData("/Users/admin/OCR_Docs/ABT-ICD.pdf");
console.log(result);
console.log(`\n\nTook ${(performance.now() - start) / 1000}s`);
