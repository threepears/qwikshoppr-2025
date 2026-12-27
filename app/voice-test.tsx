// Temporary screen for trying out speech recognition. Delete it once voice input is on the main screen.
// Open it in the simulator with:  xcrun simctl openurl booted "myapp://voice-test"
import React, { useEffect, useRef, useState } from "react";
import { Asset } from "expo-asset";
import { useLocalSearchParams } from "expo-router";
import {
  ExpoSpeechRecognitionModule as Speech,
  useSpeechRecognitionEvent,
} from "expo-speech-recognition";
import { ScrollView, StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Button } from "@rn-vui/base";
import { parseItemNames } from "@/lib/parseItems";

type Source = "mic" | "file";

export default function VoiceTest() {
  // ?run=file or ?run=mic starts right away, so the test can be scripted
  const { run } = useLocalSearchParams<{ run?: Source }>();
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [items, setItems] = useState<string[]>([]);
  const [log, setLog] = useState<string[]>([]);
  // Text can arrive as several final pieces, plus a partial piece still being recognized
  const finalPieces = useRef<string[]>([]);
  const partial = useRef("");

  const addLog = (line: string) => {
    console.log("[voice]", line);
    setLog((lines) => [...lines, line]);
  };
  const fullText = () => [...finalPieces.current, partial.current].filter(Boolean).join(" ");

  useSpeechRecognitionEvent("start", () => {
    setListening(true);
    addLog("start");
  });
  useSpeechRecognitionEvent("result", ({ isFinal, results }) => {
    const text = results[0]?.transcript ?? "";
    if (isFinal) {
      if (text) finalPieces.current.push(text);
      partial.current = "";
    } else {
      partial.current = text;
    }
    setTranscript(fullText());
    addLog(`${isFinal ? "final" : "partial"}: ${text}`);
  });
  useSpeechRecognitionEvent("nomatch", () => addLog("nomatch"));
  useSpeechRecognitionEvent("error", ({ error, message }) => addLog(`error ${error}: ${message}`));
  // "end" always comes last, after any final text
  useSpeechRecognitionEvent("end", () => {
    setListening(false);
    const names = parseItemNames(fullText());
    setItems(names);
    addLog(`end, items: ${JSON.stringify(names)}`);
  });

  const start = async (source: Source) => {
    finalPieces.current = [];
    partial.current = "";
    setTranscript("");
    setItems([]);
    setLog([]);
    try {
      const onDevice = Speech.supportsOnDeviceRecognition();
      addLog(`available: ${Speech.isRecognitionAvailable()}, on-device: ${onDevice}`);

      // On-device recognition only needs the microphone permission
      const { granted } = onDevice
        ? await Speech.requestMicrophonePermissionsAsync()
        : await Speech.requestPermissionsAsync();
      if (!granted) {
        addLog("permission denied");
        return;
      }

      let audioSource;
      if (source === "file") {
        const asset = await Asset.fromModule(require("@/assets/audio/test-list.wav")).downloadAsync();
        audioSource = { uri: asset.localUri ?? asset.uri };
      }

      Speech.start({
        lang: "en-US",
        continuous: true,
        interimResults: true,
        addsPunctuation: false,
        requiresOnDeviceRecognition: onDevice,
        audioSource,
      });
    } catch (error) {
      addLog(`failed: ${error}`);
    }
  };

  useEffect(() => {
    if (run === "file" || run === "mic") start(run);
  }, [run]);

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Voice test</Text>
      <Button
        title={listening ? "Stop" : "Start listening"}
        color={listening ? "#800000" : "#336600"}
        onPress={() => (listening ? Speech.stop() : start("mic"))}
      />
      <Button title="Use sample recording" disabled={listening} onPress={() => start("file")} />
      <Text style={styles.heading}>Heard</Text>
      <Text>{transcript || "-"}</Text>
      <Text style={styles.heading}>Items</Text>
      <Text>{items.join("\n") || "-"}</Text>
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
