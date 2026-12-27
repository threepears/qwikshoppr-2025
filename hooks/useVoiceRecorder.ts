import { useRef, useState } from "react";
import {
  ExpoSpeechRecognitionModule as Speech,
  useSpeechRecognitionEvent,
} from "expo-speech-recognition";
import { Alert } from "react-native";

type Phase = "idle" | "starting" | "recording" | "stopping";

const ERROR_MESSAGES: Partial<Record<string, string>> = {
  "no-speech": "I didn't hear anything. Please try again.",
  "not-allowed": "Please allow microphone and speech recognition access in Settings.",
  network: "Speech recognition needs an internet connection right now.",
  interrupted: "Recording was interrupted.",
};

/**
 * Records speech until stop() is called, then passes everything heard to onFinish.
 * Speech is processed on the device when supported, otherwise by the platform's servers.
 */
export function useVoiceRecorder(onFinish: (text: string) => void) {
  const [recording, setRecording] = useState(false);
  const [transcript, setTranscript] = useState("");
  // Speech events reach every mounted listener, so each recorder ignores sessions it didn't start
  const phase = useRef<Phase>("idle");
  // Text can arrive as several final pieces, plus a partial piece still being recognized
  const finalPieces = useRef<string[]>([]);
  const partial = useRef("");

  const fullText = () =>
    [...finalPieces.current, partial.current]
      .map((piece) => piece.trim())
      .filter(Boolean)
      .join(" ");

  useSpeechRecognitionEvent("start", () => {
    if (phase.current !== "starting") return;
    phase.current = "recording";
    setRecording(true);
  });

  useSpeechRecognitionEvent("result", ({ isFinal, results }) => {
    if (phase.current === "idle") return;
    const text = results[0]?.transcript ?? "";
    if (isFinal) {
      finalPieces.current.push(text);
      partial.current = "";
    } else {
      partial.current = text;
    }
    setTranscript(fullText());
  });

  useSpeechRecognitionEvent("error", ({ error, message }) => {
    if (phase.current === "idle") return;
    console.warn("Speech recognition error:", error, message);
    // Anything heard before the problem is still used when "end" arrives
    if (error !== "aborted" && !fullText()) {
      Alert.alert("Voice recording", ERROR_MESSAGES[error] ?? "Speech recognition isn't available right now.");
    }
  });

  // "end" always comes last, after any final text or error
  useSpeechRecognitionEvent("end", () => {
    if (phase.current === "idle") return;
    phase.current = "idle";
    const text = fullText();
    setRecording(false);
    setTranscript("");
    if (text) onFinish(text);
  });

  /** Pass audioUri to transcribe a recording instead of the microphone. */
  const start = async (audioUri?: string) => {
    if (phase.current !== "idle") return;
    phase.current = "starting";
    finalPieces.current = [];
    partial.current = "";
    try {
      const onDevice = Speech.supportsOnDeviceRecognition();
      // On-device recognition only needs the microphone permission
      const { granted } = onDevice
        ? await Speech.requestMicrophonePermissionsAsync()
        : await Speech.requestPermissionsAsync();
      if (!granted) {
        phase.current = "idle";
        Alert.alert("Voice recording", ERROR_MESSAGES["not-allowed"]);
        return;
      }
      Speech.start({
        lang: "en-US",
        continuous: true,
        interimResults: true,
        addsPunctuation: false,
        requiresOnDeviceRecognition: onDevice,
        audioSource: audioUri ? { uri: audioUri } : undefined,
      });
    } catch (error) {
      phase.current = "idle";
      console.error("Could not start speech recognition:", error);
      Alert.alert("Voice recording", "Speech recognition isn't available right now.");
    }
  };

  const stop = () => {
    if (phase.current !== "recording") return;
    phase.current = "stopping";
    setRecording(false);
    Speech.stop();
  };

  return { recording, transcript, start, stop };
}
