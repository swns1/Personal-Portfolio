import {pageMetadata} from "@/content/metadata";
import { Study, Chapter } from "@/components/projects/study";
import { CommandSimulation, ResultPlot } from "@/components/interactive/ash";

export const metadata = pageMetadata("Ash | Windows desktop assistant", "Local speech recognition, shared command coordination and a scoped speech study in an individual Windows project.", "/projects/ash/", "ash");
export default function Ash() {
  return <Study project="ash" intro="Ash lets a Windows user operate their PC by voice or keyboard. Speech recognition runs locally, and both inputs can resolve the same pending question.">
    <Chapter id="engineering" title="Two inputs, one command worker"><CommandSimulation />
      <p>Microphone frames pass through wake detection, voice activity detection and faster-whisper transcription. Typed requests enter the shared worker directly. A skill catalog connects command grammar and validated optional Ollama tool calls to Windows actions such as launching an app, changing volume or setting a timer.</p>
      <h3>When a click beats a spoken reply</h3><p>A user can cancel a pending action in the window while speech capture is still running. Each question carries an identifier so a late reply cannot resolve a newer prompt. Serializing commands simplifies coordination, although slow work can hold up later requests.</p>
    </Chapter>
    <Chapter id="ai" title="Personalizing wake detection"><p>Pretrained openWakeWord embeddings feed a small scikit-learn classifier fitted to the user’s recordings. The training split happens before augmentation. Held-out phrases and negative audio help evaluate recall and false wakes as the threshold changes.</p><p>Local speech recognition uses faster-whisper and CTranslate2. Optional Ollama inference handles looser phrasing. The dispatcher checks proposed tool names and arguments before acting.</p></Chapter>
    <Chapter id="analytics" title="Measuring the intended command"><p>The project compared vocabulary hints on 50 short commands from one speaker. Word error rate counts transcription edits. Agreement compares the parsed intent and target. The experiment did not measure successful execution of Windows actions.</p>
      <ResultPlot /><table><caption>Single-speaker speech study</caption><thead><tr><th>Measure</th><th>Baseline</th><th>With hints</th></tr></thead><tbody><tr><th>Command agreement</th><td>86%</td><td>94%</td></tr><tr><th>Word error rate</th><td>12.6%</td><td>5.7%</td></tr></tbody></table>
      <h3>Hardware benchmark</h3><ResultPlot hardware /><p>A separate synthetic-voice benchmark reported median transcription time of 1.8 seconds on a Ryzen 5 5600 and 139 milliseconds on an RTX 4060. Those timings cover speech-to-text only. Wake detection, silence cutoff, dispatch and speech output add their own delays.</p>
    </Chapter>
    <Chapter id="privacy" title="Privacy boundaries"><p>Windows DPAPI protects personal records under the user’s account. Notes and timers, diagnostic logs, and generated app registries have distinct retention and export policies. Online skills require opt-in, and remote inference or a handoff to another application can cross the local network boundary.</p></Chapter>
    <Chapter id="testing" title="Testing, packaging and limits"><p>The reviewed revision contained 68 tracked test modules. Windows CI defines Ruff and pytest checks, and PyInstaller packages the desktop app. The review inspected the configuration without rerunning CI or verifying a release.</p><p>Native Windows adapters limit portability. Hardware, microphone conditions and speaker variation constrain comparisons with the reported study.</p><p className="tech">Python · PySide6 · openWakeWord · WebRTC VAD · faster-whisper · Ollama · scikit-learn · PyInstaller</p><a href="https://github.com/swns1/offline-voice-activated-personal-assistant-system">Ash source on GitHub</a></Chapter>
  </Study>;
}
