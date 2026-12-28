// Temporary screen for testing speech recognition with a fixed recording. Delete it when no longer needed.
// Open it in the simulator with:  xcrun simctl openurl booted "qwikshoppr://voice-test"
import React, { useEffect, useState } from "react";
import { Asset } from "expo-asset";
import { useLocalSearchParams } from "expo-router";
import {
  ExpoSpeechRecognitionModule as Speech,
  useSpeechRecognitionEvent,
} from "expo-speech-recognition";
import { ScrollView, StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Button } from "@rn-vui/base";
import RecordButton from "@/components/RecordButton";
import { useVoiceRecorder } from "@/hooks/useVoiceRecorder";
import { parseItemNames } from "@/lib/parseItems";

export default function VoiceTest() {
  // ?run=file starts the sample recording right away, and &stopAfter=3000 stops it after 3 seconds
  const { run, stopAfter } = useLocalSearchParams<{ run?: string; stopAfter?: string }>();
  const [heard, setHeard] = useState("");
  const [log, setLog] = useState<string[]>([]);
  const { recording, transcript, start, stop } = useVoiceRecorder(setHeard);

  const addLog = (line: string) => setLog((lines) => [...lines, line]);
  useSpeechRecognitionEvent("start", () => addLog("start"));
  useSpeechRecognitionEvent("result", ({ isFinal, results }) =>
    addLog(`${isFinal ? "final" : "partial"}: ${results[0]?.transcript ?? ""}`)
  );
  useSpeechRecognitionEvent("error", ({ error, message }) => addLog(`error ${error}: ${message}`));
  useSpeechRecognitionEvent("end", () => addLog("end"));

  const begin = async (useSample: boolean) => {
    setHeard("");
    setLog([`on-device: ${Speech.supportsOnDeviceRecognition()}`]);
    if (!useSample) return start();
    const asset = await Asset.fromModule(require("@/assets/audio/test-list.wav")).downloadAsync();
    return start(asset.localUri ?? asset.uri);
  };

  useEffect(() => {
    if (run === "file") begin(true);
  }, [run]);

  useEffect(() => {
    if (!recording || !stopAfter) return;
    const timer = setTimeout(stop, Number(stopAfter));
    return () => clearTimeout(timer);
  }, [recording, stopAfter]);

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Voice test</Text>
      <RecordButton recording={recording} onPress={() => (recording ? stop() : begin(false))} />
      <Button title="Use sample recording" disabled={recording} onPress={() => begin(true)} />
      <Text style={styles.heading}>Heard</Text>
      <Text>{transcript || heard || "-"}</Text>
      <Text style={styles.heading}>Items</Text>
      <Text>{parseItemNames(heard).join("\n") || "-"}</Text>
      <Text style={styles.heading}>Events</Text>
      <ScrollView>
        <Text>{log.join("\n")}</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff",
    flex: 1,
    gap: 10,
    padding: 16,
  },
  heading: {
    fontWeight: "bold",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
  },
});
